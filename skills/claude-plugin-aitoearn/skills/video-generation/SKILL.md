---
name: video-generation
description: Generate, edit, or extend videos with available video models via list_video_generation_models and generate_video; optimizes prompts per model's conventions. Use when user asks to create, edit, extend, or storyboard a video, or mentions seedance / text-to-video / image-to-video / video-to-video.
allowed-tools:
  - list_video_generation_models
  - generate_video
  - probe_video_metadata
  - probe_audio_metadata
  - probe_image_metadata
---

# Video Generation

> For Seedance tasks, follow `references/system-prompt.md` for prompt construction.
> This file governs model selection. Apply the Seedance prompt guides only after selecting a Seedance model.

Generate, edit, or extend videos with `list_video_generation_models` and `generate_video`.

The catalog is the source of truth for every video model. For Seedance families, use `references/seedance-2-0-guide.md` for 2.0 variants; use `references/seedance-2-5-guide.md` only when routed to 2.5. For other families, use only catalog capabilities and the user's intent; do not transfer Seedance-only prompt conventions.

## Tools

- `list_video_generation_models`: call first — before routing. Read the listed IDs, capabilities, constraints and credit prices for the selected site.
- `generate_video` (v2): `prompt` required; explicitly pass the selected catalog ID in `model`; `mode` is `generate`, `edit`, or `extend`; optional `frames: {first, last}`, `references: {images, videos, audios}`, `output: {resolution, aspectRatio, duration, outputFormat, seed, watermark}`, `options`, and `groupId`.
  - `frames.first` / `frames.last` are first/last frame anchors (not ordinary references); `references.images` are ordinary reference images. Do not mix anchors with references.
  - `output.duration: -1` lets the model choose the duration. Use it only when the catalog shows `supportsAutoDuration`.
  - `output.outputFormat` accepts `mp4` or `mov`; send it only for Seedance 2.5.
  - `options.omniReferenceTaskType` accepts `auto`, `reference`, `edit`, or `extend`; send it only for Seedance 2.5. If omitted, the adapter derives `edit` / `extend` from `mode` and `reference` when reference media is present.
  - Seedance 2.5 `edit`: require at least one reference video, `output.aspectRatio: 'adaptive'`, and `output.duration: -1`.
  - Seedance 2.5 `extend`: require at least one reference video and `output.aspectRatio: 'adaptive'`.
  - Seedance 2.5 first-frame / first-last-frame: require `output.aspectRatio: 'adaptive'`.
  - Call `generate_video` once. Use the returned `taskId` with `get_generate_video_result` on the same connection until the result is ready; then report the returned media URLs.
  - Credit estimate runs automatically; if the user must confirm, wait. Do not retry a rejected cost.

Do not call other video APIs, CLIs, or local scripts.

## When to use

- Text-to-video, image-to-video, multi-reference video generation
- Video editing (replace / add / remove elements or sound)
- Video extension (forward / backward continuation)
- First-frame / first-last-frame controlled generation, keyframe / storyboard generation

## When not to use

- Static image generation — use `image-creation` instead
- SVG / vector icons, diagrams, or deterministic code-native output
- Polling task status outside the `generate_video` async lifecycle

## Decision tree

1. **Intent**: generation / editing / extension / first-last-frame? Editing keywords: `编辑/修改/替换/增加/删除`; extension keywords: `延长/延续/续写/向前/向后`. Replication keywords: `复制/仿拍/同款` — route to reference-based generation (`mode: generate`, uploaded video in `references.videos`), never `edit` / `extend`; if what "复制" means stays ambiguous (remake the content vs only reuse motion/pace), ask one merged clarifying question per the guide's 最少澄清 rule.
2. **Model selection**
   - Filter the current site’s catalog by the requested mode, frames, references and output. If no model qualifies, report the unsupported requirement and stop before submission.
   - Use a compatible model named by the user directly. If their choice is unavailable or incompatible, explain why and ask before using a compatible alternative.
   - When no model was named, compare the estimated total credits for the same job, including duration, resolution, reference media and applicable discounts. For an ordinary clip with no requested specs, use 4 seconds where supported and compare compatible resolutions, including 480p. Use the compatible option with the lowest quoted total directly, without asking the user to choose. If all compatible options lack a quote, report that the lowest price cannot be verified and stop before submission.
3. **Input state**: Check the selected model's catalog limits. For Seedance, classify the input using the guide for its family. Hard limits (30 图, 10 视频/30s, 10 音频/30s, 合计 50) are 2.5 ceilings; for 2.0 Mini use the model's own `input` limits from the catalog (图 9 / 视频 3 / 音频 3, 视频音频总 15s). Use `probe_video_metadata`, `probe_audio_metadata`, or `probe_image_metadata` only when exact resolution/duration is needed to route the model or enforce limits before submission; `generate_video` validates the same input server-side, so do not probe again just to pre-check a submission the tool will validate. These probes are billed per call and video/audio probes are async; wait for the result and reuse it.
4. **Roles**: label every input media — image: first-frame / last-frame / reference; video: edit master / extend base / reference; audio: BGM / dialogue / SFX.

## Workflow

1. Call `list_video_generation_models` and pick `model` from `id`, plus a supported `mode` and `output` (`resolution`/`aspectRatio`/`duration`/`outputFormat`). Pass the selected model ID, resolution and duration explicitly. For an unspecified duration prefer 4 seconds where supported; use `duration: -1` only when the model metadata shows `supportsAutoDuration`; use `outputFormat: 'mov'` only for Seedance 2.5 when the user needs a professional intermediate. Frame capability is indicated by `input.frames`; ordinary media limits live under `input.references`.
2. Collect prompt, constraints / avoid list, and input media URLs. Label every image / video / audio role; enforce hard limits from `input` constraints; check the selected model's reference limits. When you need to check provided material against the hard limits yourself, use the matching Volcengine probe once (video: `probe_video_metadata`; audio-only: `probe_audio_metadata`; image: `probe_image_metadata`). Do not probe the same URL twice; `generate_video` also validates input server-side.
3. For Seedance only, run the 8-step workflow per `seedance-2-0-guide.md` (2.0; `镜头1/2/3` instead of timestamps) or per `seedance-2-5-guide.md` when routed to 2.5 (timestamp control, free aspect ratio, multi-view): ① parse goal (story contract + dialogue ledger + required-entity list) → ② compile long text → ③ two-pass material understanding → ④ duty mapping + `【未采用素材】` → ⑤ confidence routing → ⑥ sole task + aspect-ratio gate (`请注意这不是视频编辑。` only on gate trigger) → ⑦ param rules → ⑧ template purification.
4. For other families, compose the prompt from the brief and the selected model's capabilities. For Seedance, select the template family: base / reference / multi-material / long-video / editing (sole master + range closure + motion-slot) / extension (boundary anchoring + single continuous instance) / keyframe (`@图片N作为首帧。` verbatim) / storyboard (≤15) / whitebox / emotion-camera-audio.
5. Compose the prompt for the selected model — replace all `<占位符>`. Do not write `output.aspectRatio` / `output.duration` / `output.resolution` into the prompt. Do not auto-add quality/watermark/subtitle constraints unless user requested. For `复制/仿拍/同款` requests, describe which action, camera movement or pacing to borrow from the source and what to create anew. Apply the 带参考素材的生成 template only when the selected model belongs to Seedance. For MiniMax H3 and other families, express those directions in the selected model’s own prompt format. Describe the result as a remake.
6. Call `generate_video` once per requested video. Pass anchors in `frames: {first, last}` and ordinary references in `references: {images, videos, audios}`.
7. Wait for the async task to complete, verify `videoUrl` / `coverUrl` and check subject, style, and motion quality.
8. Iterate with one targeted change if needed. Re-apply invariants on every retry.
9. Report every completed `videoUrl` from this task, not only the latest one: one list item per video with a short label and the exact URL. If some tasks failed, list them separately with the error. Also report the final prompt, model, and params. When the agent selected the model, add a short note once in the result, in the user’s language, e.g. “下次也可以直接指定视频模型，比如说『用 MiniMax H3 生成』。” Use a model available on the current site for the example.

## References

- `references/system-prompt.md` — for Seedance prompt construction: role, authority order, 15 iron rules, decision path, tool discipline, content-safety red lines, delivery format. Supersedes free-form judgement; does not repeat the guides.
- `references/seedance-2-0-guide.md` — Seedance 2.0 methodology guide: 11 principles, 5 input states, 8-step workflow, all templates, output contract, 26-point self-check; `镜头1/2/3` instead of timestamps, fixed 6 ratios, single-view, text generation patches (1080p/4K is 2.0 standard-only; Mini/Fast are 480p/720p)
- `references/seedance-2-5-guide.md` — same methodology; use when routed to 2.5 (timestamps, >15s, larger reference sets, precise editing, keyframes/storyboard/whitebox, multi-view)
- `references/model-comparison.md` — 2.0 Mini / 2.0 Fast / 2.0 standard / 2.5 capability table and routing decision tree
