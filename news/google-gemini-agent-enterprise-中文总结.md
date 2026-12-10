# Google 企业版 Gemini Agent 全球上线：同一平台里能跑 Claude 和 OpenAI 的模型

- **分类**：新闻 / 企业 AI、智能体
- **机构**：Google（Sundar Pichai、Thomas Kurian）
- **发布日期**：2026-12-09
- **收录日期**：2026-12-10
- **原文链接**：https://blog.google/company-news/inside-google/message-ceo/gemini-agent-expansion/
- **配图**：![Gemini 管理控制台示意图](images/google-gemini-agent.webp)
- **图片来源**：Google Workspace 官方博客配图（Gemini 管理控制台）

## 核心结论

Google 12 月 9 日宣布企业版 Gemini Agent 全球分阶段上线：10 月首次亮相的通用工作智能体，如今深度嵌入 Workspace（Gmail、Docs、Sheets、Slides、Chat、Drive），并打通 Microsoft 365、Salesforce、Slack、Jira、ServiceNow 等系统。最大看点是模型策略：默认针对 Gemini 4 Neon 优化，但管理员即日起可接入 Anthropic 的 Claude Opus 5.5 / Sonnet 5.5，OpenAI 模型下周进入预览。Google 称届时将成为唯一一家在同一企业 AI 平台内提供三家顶级闭源模型家族的超大规模云厂商。同时推出的“minis”子智能体中，团队版 minis 拥有独立的 Workspace 账号、邮箱与 Drive。企业 AI 的竞争正在从“模型之争”转向“平台/入口之争”。

## 从“知道”到“做到”：智能体直接长在 Workspace 里

Pichai 在博客中的表述是：用户对 Gemini 的期待已经从“知道事情”转向“做成事情”。Gemini Agent 不再是侧边栏里的聊天框，而是一个常驻云端的运行时：一个提示就能完成多步骤工作，关掉笔记本后长任务与定时任务仍在云端继续。Gmail 的 AI Inbox 可以一键把紧急客户邮件转成多步骤任务——从 Drive 拉项目进度、起草回复、等人确认再发出；Docs、Sheets、Slides 变成智能体与人实时共编的画布；团队还可以把成熟流程存为可复用的“技能”，同事在各自权限内直接运行。配套的统一管理控制台（gemini.admin.google.com）让 IT 部门在一个地方管理 Gemini、minis、策略与用量。Google 还称已有近 90% 的财富 100 强企业在使用 Gemini，知识工作席位售出超 1 亿。

## Minis：给子智能体发一个“员工身份”

本次推出的 minis 是专攻某一职能、角色或项目的子智能体，分个人版与团队版。个人 minis 在用户自己的身份下工作，不能在未经明确批准的情况下对外发送信息；团队 minis 则拥有独立的 Workspace 账号、邮箱地址（name@agents.yourcompany.com）、Drive、Calendar 与云端电脑，从零权限起步，只能访问被明确共享的文件夹、邮件串与 Chat 空间。Google 的考虑很直白：一个既能读你全部草稿、又能对外发邮件的智能体，泄漏风险不可接受——“不受约束的代理能力是任何企业都无法接受的风险”。Logitech 的早期测试者已经像入职新员工一样给 minis 分配收件箱与群聊席位。Minis 目前处于预览阶段，未来 10 天内陆续推出。

## 事实 vs 传闻/待验证

- **发生了什么**：2026 年 12 月 9 日，Google 宣布企业版 Gemini Agent 全球分阶段上线，嵌入 Workspace 应用并推出 minis 与统一管理控制台；Claude Opus 5.5 / Sonnet 5.5 即日起可由管理员接入，OpenAI 模型下周进入预览；另有 20 多个开放标准合作集成，以及 Databricks、Snowflake 的自然语言查询预览。
- **为什么值得追踪**：这是 Google 迄今最明确的一次表态：宁愿把竞争对手的模型请进自家产品，也不愿丢掉 Workspace 这个入口。企业 AI 的胜负手正在从“谁的模型更聪明”变成“谁拥有员工每天工作的地方、以及跨应用的执行能力”；而 minis 的“员工身份”设计（独立账号、零权限起步）可能成为企业部署智能体舰队的治理模板。
- **事实 vs 传闻/待验证**：上线范围、模型接入时间与 minis 机制均来自 Google 官方博客（Pichai、Kurian 与 Workspace 团队三篇），可核实；“唯一一家同时提供三家顶级闭源模型家族的超大规模云厂商”是 Google 的自述，需等 OpenAI 模型预览真正上线才成立；通过 Google 调用 Claude 与 OpenAI 模型的定价未公布；现有客户需在未来几周内分阶段接入，首批为新的 Business Standard/Plus 自助客户。
- **后续值得更新的证据**：OpenAI 模型预览上线后的实际体验与定价；企业客户（Deloitte、Logitech、AirAsia Next 等）的落地反馈；minis 在真实组织中的权限事故或治理案例；微软、Anthropic 等对手是否跟进类似的“多模型平台”打法。
