# AiToEarn MCP OAuth 连接器

AiToEarn MCP 使用 OAuth。中国版服务器为 `https://aitoearn.cn/api/ai/agent/mcp`，国际版服务器为 `https://aitoearn.ai/api/ai/agent/mcp`。

在豆包添加 MCP 时只填写服务器 URL；不要添加认证请求头、环境变量、本地凭证文件或旧连接脚本。由客户端在服务端 discovery 后打开 OAuth 登录与授权流程。

授权时必须请求 `mcp offline_access` scope（包含 `offline_access`），授权服务器才会签发 refresh_token 用于自动续期；缺少 `offline_access` 时 access token 过期后只能重新走交互式授权。若客户端支持在连接配置或授权参数中指定 scope，应使用 `mcp offline_access`。

工具未出现时，指导用户在豆包连接器设置重新连接并完成 OAuth。若没有授权入口或授权失败，说明 MCP 尚未连接并停止，不要伪造工具调用或改用静态鉴权。
