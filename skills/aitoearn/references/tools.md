# MCP 工具发现与索引

## 查找和验证工具

- 先确认当前 OAuth 连接对应用户选择的站点。使用宿主列出或搜索这条连接的工具，并按实际显示的工具名、工具描述和输入 schema 调用。宿主支持查看完整目录时，读取所有分页。下方索引用于按业务寻找候选工具。
- 新增工具、按平台和发布模式生成的工具，以及部署额外提供的工具，都从当前连接查找。发布先读 `list_channel_platforms` 和 `get_channel_platform`，再从宿主工具列表选择相符的创建发布流程和选项工具。
- 没有连接时按本包 OAuth 指引重连。有连接但缺少某个工具时，说明缺哪一步以及哪个站点，保留已完成的查询结果。站点、账号、权限、积分和平台支持以实际响应为准。
- 对外发布、启用或手动触发定时计划、提交或审核推广任务、删除和可能产生费用的操作，先核对目标、范围和影响。用户已明确授权同一操作时可执行。如果工具元数据或说明明确要求单独审批，按要求在调用前确认。写操作返回超时或结果未知时，先查询记录；确认未执行且可安全重试后再提交。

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
