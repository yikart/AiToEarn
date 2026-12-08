# 内容与媒体

- 生图或风格改编先选支持的图像模型；裁剪、旋转、调色、压缩、水印等确定性修改用像素编辑工具。生成、编辑或续写视频先核对可用模型及输入约束。
- 剪辑前核对简报、源素材和既有时间线。按实际素材选段、规划顺序和节奏，需要时分离音轨、去硬字幕或准备替代素材。检查剪点音频衔接。执行后回读同一工程、预览或核验导出成片的画面和音轨。
- 视频理解先用采样帧、音频或字幕定位证据。直接视频理解需要用户明确要求。提字幕直接使用字幕识别；完整逐字稿先分离人声，再用实际返回的人声音轨转写。旁白、对白、音效和环境声按可用的音频生成模型执行。

## 媒体验证和异步结果

查询模型、准备素材和确定参数后再提交。提交返回 `taskId` 时，按该工具说明用同一连接的配对查询工具轮询，输入为 `{ taskId }`。例如 `generate_video` 对应 `get_generate_video_result`，`export_project` 对应 `get_export_project_result`，`call_maas_proxy` 对应 `get_call_maas_proxy_result`。按工具描述和实际返回判断处理中、成功或失败。处理中按合理间隔查询，保留任务 ID 并避免重复提交。成功后原样交付最终媒体 URL。

## 按任务读取专项流程

开始或继续视频任务先读视频工作原则。涉及创作决策时先读剪辑规划，再读工程操作；确定的机械调整可直接读工程操作。

- [byted-asset-preparation](byted-asset-preparation/guide.md) — 素材需要拆分音画、去除硬字幕、适配格式或寻找替代来源时，读取素材准备指南。
- [byted-audio-continuity](byted-audio-continuity/guide.md) — 裁切、重排或变速后出现爆音、底噪突变或声音断点时，读取音频衔接指南。
- [byted-basic-working-principles](byted-basic-working-principles/guide.md) — 开始或继续任何视频创作、剪辑或局部修改前，先读视频工作原则。
- [byted-mediakit-asr](byted-mediakit-asr/guide.md) — 提取字幕时直接走字幕识别；需要逐字稿时，先分离人声，再转写。
- [byted-mediakit-audiogen](byted-mediakit-audiogen/guide.md) — 从文本、音色或参考音频生成旁白、对白、音效或环境声时，使用 Seed Audio。
- [byted-mediakit-cloudedit-basic](byted-mediakit-cloudedit-basic/guide.md) — 需要读取、创建或修改 CloudEdit 工程，或预览和导出成片时，读取时间线操作指南。
- [byted-mediakit-cloudedit-planner](byted-mediakit-cloudedit-planner/guide.md) — 需要根据素材决定选段、叙事顺序和节奏时，先制定 CloudEdit 剪辑方案。
- [byted-mediakit-media-understand](byted-mediakit-media-understand/guide.md) — 需要概括视频、音频或图片，定位事件或提取带时间戳的证据时，读取媒体理解指南。
- [image-creation](image-creation/guide.md) — 从提示词或参考图生成图片，或对现有图片进行生成式改图、换风格时，读取创作指南。
- [image-edit](image-edit/guide.md) — 对已有图片做裁剪、旋转、缩放、调色、压缩或格式转换时，读取像素编辑指南。
- [video-generation](video-generation/guide.md) — 用 Seedance 生成、编辑或续写视频时，读取模型选择与提示词指南。
