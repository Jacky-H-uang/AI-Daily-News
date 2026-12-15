# Google 把主动型 Gemini agent 免费推向消费者，Gemini Live 升级为智能体

- **分类**：新闻 / 产品发布、智能体
- **机构**：Google
- **发布日期**：2026-12-14
- **收录日期**：2026-12-15
- **原文链接**：https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-agent/
- **配图**：![Gemini agent 跨应用主动办事示意图](images/google-gemini-agent-live.webp)
- **图片来源**：表达本条主题的示意图

## 核心结论

Google 12 月 14 日发布新版 Gemini agent 并升级 Gemini Live。新 Agent 标签页把快问、持续计划与后台差事放进同一条持续对话：主动晨报、未付账单/撞期/紧急邮件提醒，跨 Gmail、Calendar、Drive、Photos 办事，经许可可用 Google Password Manager 代登录、Google Pay 结账，还能代打电话给商家。免费，先推美国、加拿大、澳大利亚、韩国，覆盖 Android/iOS/web/macOS/Windows，更多国家明年初跟进。Gemini Live 同步全球免费升级（由 Gemini 4 Live 驱动，70 多种语言）：摄像头/屏幕共享直接转行动，可并行派活，挂断后后台继续做完并通知。能力质量为官方宣传口径，部分功能（Google Messages、UCP 结账）仍是 beta 或分阶段。

## 分发优势的完整形态：邮箱、日历、密码、支付在同一家

这条的真正分量在组合：主动提醒需要读邮箱与日历，代登录需要密码管理器，结账需要支付工具，代打电话需要通信入口——Google 是少数把这些都握在自己手里的公司。企业版 Gemini Agent 12 月 9 日已全球上线（本仓库 12-10 批收录），这次是把同一套主动型 agent 下放到免费消费者档。与 OpenAI 同日把 Skydive 锁在 Pro 档形成对照：Google 赌分发与数据入口，OpenAI 赌付费深度。

## 后台办事的隔离与确认机制

官方称后台网页工作跑在硬件隔离的虚拟机（Agent Compute Engine）里，发送与购买前需用户确认。主动型 agent 的风险面也随之扩大：它读的上下文越多，误提醒、误操作与提示注入的攻击面越大；「先确认再执行」的边界划在哪里、哪些动作免确认，是这批产品共同的未答题。免费档的算力成本由谁承担、限额如何设置，官方未披露。

## 事实 vs 传闻/待验证

- **发生了什么**：2026 年 12 月 14 日，Google 发布消费者版 Gemini agent（四国免费先行）并全球升级 Gemini Live 为可后台办事的智能体形态。
- **为什么值得追踪**：这是主动型 agent 第一次以免费消费者产品形态大规模推出，且握有邮箱/日历/密码/支付的完整入口组合，竞争维度从模型能力转向分发与权限。
- **事实 vs 传闻/待验证**：推出国家、平台、免费为官方事实；「唯一能做到」类能力宣称为营销口径；Messages 与 UCP 等为 beta/分阶段，实际可用性因账号而异。
- **后续值得更新的证据**：更多国家开放节奏；免费档限额与成本口径；误操作与提示注入的公开案例；与 ChatGPT/Claude 主动型功能的用户留存对比。
