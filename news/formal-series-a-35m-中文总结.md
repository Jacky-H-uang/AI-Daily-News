# Agent 安全初创 Formal 完成 3500 万美元 A 轮，a16z 领投：给 AI agent 的权限上“网络层刹车”

- **分类**：新闻 / AI 创业、Agent 安全
- **机构**：Formal
- **发布日期**：2026-12-08
- **收录日期**：2026-12-09
- **原文链接**：https://techcrunch.com/2026/12/08/a-crypto-wunderkind-raised-35m-from-a16z-thrive-to-solve-ais-fundamental-cybersecurity-problem/
- **配图**：![Formal 示意图](images/formal-series-a-35m.webp)
- **图片来源**：TechCrunch 报道配图（创始人照片）

## 核心结论

Agent 安全初创 Formal 12 月 8 日宣布完成 3500 万美元 A 轮融资，由 a16z 领投（合伙人 Zane Lackey），Thrive Capital、YC、Definition Capital 参投，累计融资约 4000 万美元。Formal 的产品思路很“老派”：不在应用层打补丁，而是在网络层放一个可编程代理（proxy），为 AI agent 强制执行最小权限访问策略——agent 能访问哪些系统、能做什么操作、数据能发往哪里，都在通信发生的那个点上实时裁决。客户名单包括 Cursor、Notion、Decagon、Lovable、Granola、Asana、Mercury，都是最挑剔安全方案的 AI 原生公司。

## 最小权限的老问题，AI 把它变成了新问题

“最小权限”原则自 1975 年就已存在：一个进程、系统或身份只能访问完成工作所必需的内容。但现实是，一旦给了邮箱、数据库或企业 SaaS 的访问权，就很难控制拿到权限的人（或 agent）在里面具体做什么。Formal 创始人 Mokhtar Bacha 的判断是：AI 让这个问题陡然恶化，因为 agent 继承了人的宽泛权限，还能以极高速度执行成千上万次操作；攻击者一旦拿到系统凭证，同样继承这套过度授权。Formal 的解法是把认证策略集中到一个系统，在 agent 与内外系统通信的网络层实时执行，策略可随任务动态调整，甚至由 AI agent 自己检查流量、发现问题并自动生成策略，实现“自愈”。

## 26 岁自学成才的创始人：从以太坊少年到网络安全创业者

创始人 Mokhtar Bacha 今年 26 岁，是自学成才的法国开发者：16 岁结识以太坊联合创始人 Joseph Lubin，17 岁被 Lubin 招进其区块链公司 ConsenSys 工作；2023 年创立 Formal。a16z 合伙人 Zane Lackey（Etsy 前 CISO、Signal Sciences 联合创始人，该公司 2020 年以 7.75 亿美元被 Fastly 收购）称，Bacha 从加密到网络安全的职业路径“极为罕见”，而 Formal 拿下的客户质量是打动他的关键——Lackey 还透露，Formal 还有一些不能公开的客户“更令人印象深刻”（此为投资人单方面表述，未经证实）。

## 融资细节与扩张计划：23 人团队，将在纽约设办公室

本轮 3500 万美元 A 轮由 a16z 领投，Thrive Capital、YC、Definition Capital 参投，累计融资约 4000 万美元。值得一提的插曲是 Thrive 的入局方式：Bacha 因在纽约找联合办公空间，经朋友介绍到 Thrive 办公室办公，Thrive 合伙人 Philip Clark 注意到他陆续签下硅谷大客户，才决定投资。Formal 目前总部位于旧金山，团队 23 人，计划用本轮资金招聘并在纽约开设首个正式办公室。

## 事实 vs 传闻/待验证

- **发生了什么**：2026 年 12 月 8 日，Formal 宣布完成 3500 万美元 A 轮，a16z 领投（合伙人 Zane Lackey），Thrive Capital、YC、Definition Capital 参投，累计融资约 4000 万美元；公司 2023 年由 26 岁的 Mokhtar Bacha 创立，现有 23 人，总部旧金山，计划在纽约设办公室；产品为网络层可编程代理，强制执行最小权限策略。
- **为什么值得追踪**：AI agent 落地企业的最大障碍之一不是能力，而是权限失控：agent 一旦获得宽泛凭证，就可能越权操作或泄露数据。Formal 把安全控制点下沉到网络层，若被头部 AI 公司采纳，有机会成为 agent 时代的基础设施层；a16z 与 Thrive 同时下注，说明安全赛道正从“模型对齐”向“运行时管控”转移。
- **事实 vs 传闻/待验证**：融资金额、领投与参投方、累计融资、创始人背景、客户名单（Cursor、Notion、Decagon、Lovable、Granola、Asana、Mercury）均来自公司公告与 TechCrunch 报道，可核实；客户名单为“据公司称”。“还有不能公开的客户更令人印象深刻”为投资人单方面表述，未经证实，不宜当作事实。
- **后续值得更新的证据**：Formal 是否公布客户案例与部署规模；网络层代理方案与应用层沙箱、权限框架（如 Anthropic 的 Siren 等）的实际效果对比；下一轮融资与估值；纽约办公室落地与招聘进展。
