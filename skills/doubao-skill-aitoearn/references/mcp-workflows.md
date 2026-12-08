# AiToEarn MCP 工作流程

## 目录

- [查找和验证工具](#查找和验证工具)
- [媒体验证和异步结果](#媒体验证和异步结果)
- [文件、普通草稿和素材](#文件普通草稿和素材)
- [矩阵发布](#矩阵发布)
- [DramaBox 短剧发布](#dramabox-短剧发布)
- [任务广场与推广](#任务广场与推广)
- [固定工具索引](#固定工具索引)


## 查找和验证工具

- 先确认当前 OAuth 连接对应用户选择的站点。使用宿主列出或搜索这条连接的工具，并按实际显示的工具名、工具描述和输入 schema 调用。宿主支持查看完整目录时，读取所有分页。下方索引用于按业务寻找候选工具。
- 新增工具、按平台和发布模式生成的工具，以及部署额外提供的工具，都从当前连接查找。发布先读 `list_channel_platforms` 和 `get_channel_platform`，再从宿主工具列表选择相符的创建发布流程和选项工具。
- 没有连接时按本包 OAuth 指引重连。有连接但缺少某个工具时，说明缺哪一步以及哪个站点，保留已完成的查询结果。站点、账号、权限、积分和平台支持以实际响应为准。
- 对外发布、启用或手动触发定时计划、提交或审核推广任务、删除和可能产生费用的操作，先核对目标、范围和影响。用户已明确授权同一操作时可执行。如果工具元数据或说明明确要求单独审批，按要求在调用前确认。写操作返回超时或结果未知时，先查询记录；确认未执行且可安全重试后再提交。

## 媒体验证和异步结果

查询模型、准备素材和确定参数后再提交。提交返回 `taskId` 时，按该工具说明用同一连接的配对查询工具轮询，输入为 `{ taskId }`。例如 `generate_video` 对应 `get_generate_video_result`，`export_project` 对应 `get_export_project_result`，`call_maas_proxy` 对应 `get_call_maas_proxy_result`。按工具描述和实际返回判断处理中、成功或失败。处理中按合理间隔查询，保留任务 ID 并避免重复提交。成功后原样交付最终媒体 URL。

## 文件、普通草稿和素材

- 本地文件先用 `request_file_upload` 取得 `assetId`、签名上传地址和必需请求头。将用户选定的文件按返回的 `httpMethod` 和 `requiredHeaders` 上传到该签名地址，成功后以原 `assetId` 调用 `confirm_file_upload`，用它返回的 URL 继续生成、编辑或发布。签名地址只用于上传，不当作交付链接。
- 用 `list_media`、`get_media` 查已有媒体。普通草稿使用 `list_draft_groups`、`list_drafts`、`get_draft` 定位，再按需要创建或删除。火山素材使用 `list_volcengine_asset_groups` 和 `list_volcengine_assets` 识别分组及素材 ID，按当前 schema 管理。
- 矩阵计划的草稿和发布素材使用计划专属工具。用户要求导入普通草稿时，先查来源，再按 `import_publish_drafts` 的要求选择单项或分组。

## 矩阵发布

1. 先读取 `get_matrix_publish_workflow_guide`。用 `list_matrix_publish_plans` 和 `get_matrix_publish_plan` 判断新建还是变更。
2. 核对内容形式、排期、账号、素材和计划状态。用 `validate_matrix_publish_plan_accounts` 确认目标账号可绑定。按需要绑定、登记素材、创建或导入草稿。用 `get_matrix_publish_plan_draft_stats` 确认可用草稿，再决定是否配置自动供稿。
3. 创建和启用分别处理。按工具审批要求启用、删除或重试。失败时先用 `list_matrix_publish_records` 看失败原因和状态，再按矩阵记录重试的条件处理。同一规则不适用于普通发布任务。

## DramaBox 短剧发布

先读 `get_publish_plan_workflow_guide`，用 `list_publish_plans` 和 `get_publish_plan` 查现有计划。从 `list_dramabox_dramas` 选择实际剧目，并核对目标账号。将建计划、绑账号、绑剧目、启用和手动触发视为独立操作；启用排期和立即运行分别确认。用 `get_publish_plan_performance` 核对近期运行和成效。

## 任务广场与推广

- 接任务时先用 `recommend_tasks`、`list_market_tasks` 或 `list_promotion_tasks` 找符合条件的任务，读取任务详情、素材及要求，再使用该任务类型对应的接受、核验、提交、取消或放弃工具。品牌评论、互动、关注和推广任务各自有专用流程；仅根据实际任务类型和用户授权选择。按任务详情或审核时间线核对执行结果。
- 发推广任务时先算费用和曝光，再按工具说明核对预算、平台、内容和审核要求。使用 `create_promotion_task` 或对应的互动发布工具；用已发布任务、参与者、内容安全与结算相关的工具跟踪。审批、驳回或停止前确认操作对象，执行后回查状态。

## 固定工具索引

用索引定位候选操作。具体参数、权限和当前是否可调用以宿主从已授权连接发现的 schema 为准。

### 媒体生成与编辑

- `enhance_video`、`create_project`、`list_projects`、`update_project`、`read_project`
- `sync_materials`、`update_materials`、`list_materials`、`inspect_materials`、`list_resources`
- `list_scenario_skills`、`read_scenario_skill`、`preview_timeline`、`inspect_elements`、`edit_element`
- `split_element`、`edit_track`、`export_project`、`probe_video_metadata`、`probe_audio_metadata`
- `probe_image_metadata`、`asr_subtitles`、`analyze_video_highlights`、`media_understanding`、`extract_frames`
- `separate_voice`、`erase_video_subtitle_pro`、`matte_greenscreen_video`、`erase_image`、`remove_image_background`
- `call_maas_proxy`、`image_edit`、`list_image_models`、`generate_image`、`extract_video_frame`
- `list_video_generation_models`、`generate_video`

### 社媒账号与普通发布

- `list_channel_accounts`、`get_channel_account`、`list_channel_platforms`、`get_channel_platform`、`list_channel_publish_records`
- `get_channel_publish_record`、`get_channel_publish_user_action`、`publish_channel_task_now`、`cancel_channel_publish_task`、`update_channel_publish_at`
- `request_channel_publish_update`、`upload_wechat_article_image`

### 素材、上传和草稿

- `list_draft_groups`、`list_drafts`、`get_draft`、`create_draft`、`delete_draft`
- `list_media`、`get_media`、`list_volcengine_asset_groups`、`get_volcengine_asset_group`、`create_volcengine_asset_group`
- `update_volcengine_asset_group`、`delete_volcengine_asset_group`、`list_volcengine_assets`、`get_volcengine_asset`、`create_volcengine_asset`
- `update_volcengine_asset`、`delete_volcengine_asset`、`request_file_upload`、`confirm_file_upload`

### DramaBox 短剧发布

- `get_publish_plan_workflow_guide`、`list_dramabox_dramas`、`list_publish_plans`、`get_publish_plan`、`create_publish_plan`
- `bind_publish_plan_accounts`、`bind_publish_plan_dramas`、`set_publish_plan_status`、`run_publish_plan`、`get_publish_plan_performance`

### 矩阵发布

- `get_matrix_publish_workflow_guide`、`list_matrix_publish_plans`、`get_matrix_publish_plan`、`get_matrix_publish_plan_overview`、`validate_matrix_publish_plan_accounts`
- `list_matrix_publish_records`、`get_matrix_publish_plan_draft_stats`、`get_matrix_publish_plan_draft_supply`、`create_matrix_publish_plan`、`update_matrix_publish_plan`
- `delete_matrix_publish_plan`、`set_matrix_publish_plan_status`、`bind_matrix_publish_plan_accounts`、`unbind_matrix_publish_plan_account`、`retry_matrix_publish_record`
- `set_matrix_publish_plan_draft_supply`、`delete_matrix_publish_plan_draft_supply`、`list_publish_assets`、`list_matrix_publish_drafts`、`create_publish_draft`
- `import_publish_drafts`、`delete_publish_draft`、`create_publish_asset`、`delete_publish_asset`

### 任务广场与推广

- `calculate_promotion_cost`、`calculate_promotion_exposure`、`create_promotion_task`、`list_my_published_tasks`、`get_published_settlement_stats`
- `get_promotion_content_safety`、`rerun_promotion_content_safety`、`update_promotion_task`、`list_published_task_participants`、`approve_published_submission`
- `reject_published_submission`、`stop_published_task`、`publish_interaction_task`、`correct_interaction_target_work`、`accept_promotion_task`
- `list_my_tasks_by_type`、`supply_promotion_work_link`、`correct_promotion_work_link`、`list_promotion_tasks`、`get_promotion_task`
- `get_acceptable_task_reward`、`get_accepted_task_detail`、`get_accepted_task_stats`、`cancel_accepted_task_submission`、`abandon_accepted_task`
- `get_accepted_task_timeline`、`list_accepted_task_audit_records`、`list_accepted_task_settles`、`delete_unsubmitted_participation`、`recommend_tasks`
- `list_market_tasks`、`get_task_detail`、`list_task_materials`、`list_my_tasks`、`get_my_task_detail`
- `accept_task`、`submit_task`、`abandon_task`、`get_interaction_workbench`、`get_follow_account_workbench`
- `get_other_task_workbench`、`accept_interaction_task`、`verify_interaction_task`、`submit_interaction_task`、`get_my_task_stats`
- `list_brand_comment_records`、`get_brand_comment_target_work`、`submit_brand_comment_task`、`verify_follow_account_task`、`submit_follow_account_task`
- `verify_douyin_follow_task`、`submit_other_task`、`cancel_task_submission`、`get_my_task_timeline`、`list_my_task_settles`

### 异步结果查询

- `get_analyze_video_highlights_result`
- `get_asr_subtitles_result`
- `get_call_maas_proxy_result`
- `get_enhance_video_result`
- `get_erase_video_subtitle_pro_result`
- `get_export_project_result`
- `get_extract_frames_result`
- `get_generate_video_result`
- `get_matte_greenscreen_video_result`
- `get_media_understanding_result`
- `get_probe_audio_metadata_result`
- `get_probe_video_metadata_result`
- `get_separate_voice_result`
