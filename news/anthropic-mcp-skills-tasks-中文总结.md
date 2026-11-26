# Anthropic 升级 MCP：服务器可直接下发 Skills，后台任务与中途确认正式可用

- **分类**：新闻 / 开发者工具、Agent 协议
- **机构**：Anthropic
- **发布日期**：2026-11-24
- **收录日期**：2026-11-26
- **原文链接**：https://www.unite.ai/anthropic-brings-server-supplied-skills-and-background-tasks-to-claude/
- **配图**：![Anthropic MCP 升级示意图](images/anthropic-mcp-skills-tasks.webp)
- **图片来源**：示意图

## 核心结论

2026 年 11 月 24 日，MCP 发布两周年之际，Anthropic 宣布四项升级：Skills over MCP 进入公开 beta——MCP 服务器可随工具一起下发分步工作流技能（SKILL.md），Claude 按需加载、随服务器自动更新；Tasks 与 Elicitation 正式 GA——服务器可在后台运行长耗时操作或完整智能体循环，执行中途可暂停请求用户输入或确认；File Uploads 即将推出。Anthropic 称 MCP 开发者工具月下载量已超 7 亿次，Claude 已有 1 万多个 MCP 连接器。这是 MCP 从“工具调用协议”向“Agent 协作层”的关键一步：技能、长任务与人机确认补齐后，服务器不再只是被动提供工具，而能主动编排工作流；但落地程度取决于各服务器与客户端是否跟进实现同一批扩展。

## Skills over MCP：技能跟着服务器走

过去 MCP 只告诉模型“服务器能做什么”（工具名与描述），怎么做要靠用户自己写提示词或装本地技能。Skills over MCP 把“怎么做”也交给了服务器：服务器可以随工具一起发布最佳实践、分步工作流或针对特定组织定制的 playbook，格式是一组包含 SKILL.md 的文件，Claude 只在需要时才加载，用完即走，更新随服务器一起到达，用户无需另行安装。Anthropic 举的例子包括 Shopify 的网店设计与更新、HubSpot 的客户入驻、Atlassian 的组织内分析，以及即将推出的 Carta 股权签发技能。安全上也有约束：客户端须在使用前校验每个文件的大小与 SHA-256 摘要，变更后须重新获得批准。开放范围上，Skills 默认向 Pro、Max、Ultra 用户开启，Team 档需管理员启用，Enterprise 档即将推出。

## Tasks 与 Elicitation：长任务后台跑，中途能问人

Tasks 让服务器把耗时操作或一整个 Agent 循环放到后台执行，Claude 可以先去做别的事、稍后再取回结果，断线或重启后凭同一个任务 ID 恢复；ZoomInfo 已用它做以往需要多轮提示才能完成的深度客户与联系人调研。Elicitation 则补上了执行中途的人机确认环节：服务器可以在继续之前暂停下来，通过表单或链接请求用户输入——Supabase 用它确认付费项目成本与破坏性 SQL，Railway 用它在可能产生破坏性变更前征求同意，GitHub 用它在删除仓库前索要仓库名。规范明确禁止服务器用表单索要密码、API 密钥、访问令牌或支付凭证，客户端还须标明请求方身份并提供拒绝与取消选项。Tasks 与 Elicitation 先向 Pro、Max、Ultra 用户开放，再推广至 Team 与 Enterprise。

## File Uploads 还在路上，生态数字要打折看

第四项 File Uploads 尚未正式推出：它将允许 PDF、电子表格与图片直接传给 MCP 服务器，而不经过模型的上下文窗口。需要注意的是，该扩展目前仍是实验性质，尚未纳入 MCP 规范，官方明确预期会有破坏性变更。Anthropic 同时公布的生态数字——MCP SDK 月下载量超 7 亿次、Claude 上有 1 万多个连接器、按需工具搜索可让多服务器场景下的工具定义上下文占用减少 85% 以上——均为公司自述，且“下载量”不等于活跃使用量。这次升级的真正含金量，要看有多少主流服务器在未来几个月内实现 Skills、Tasks 与 Elicitation，以及其他客户端（而不仅是 Claude）是否跟进同一批扩展。

## 事实 vs 传闻/待验证

- **发生了什么**：2026 年 11 月 24 日，Anthropic 宣布 Skills over MCP 公开 beta、Tasks 与 Elicitation 正式 GA、File Uploads 即将推出；Skills 默认向 Pro、Max、Ultra 开启，Tasks/Elicitation 先向这三档开放，再推广至 Team/Enterprise。
- **为什么值得追踪**：MCP 是当前 Agent 生态事实上的开放标准，这次升级把“技能下发、后台长任务、中途确认”三块拼图补齐，直接决定 Claude 及兼容客户端上 Agent 工作流能做到多复杂、多自主。
- **事实 vs 传闻/待验证**：四项升级内容、开放范围与示例均来自 Anthropic 2026 年 11 月 24 日官方公告（经 Unite.AI 报道）；月下载量超 7 亿次、1 万多个连接器、上下文占用减少 85% 以上均为 Anthropic 自述，未经独立核验；File Uploads 仍为实验性质，尚未纳入 MCP 规范；另需注意，Unite.AI 的该篇报道标注为 AI 生成、经编辑审核。
- **后续值得更新的证据**：主流 MCP 服务器（Shopify、GitHub、Supabase 等）对新扩展的实际接入情况；Claude 之外客户端的跟进程度；File Uploads 何时正式推出并稳定下来；真实场景中后台任务与中途确认的使用反馈。
