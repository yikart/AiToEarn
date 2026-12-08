# 素材与运营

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
