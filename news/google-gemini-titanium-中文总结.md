# Google 发布 Gemini Titanium：前沿网络安全模型只进审核层级 Fairwind Beacon，48 小时内测挖出逾 100 个零日

- **分类**：新闻 / 网络安全、前沿模型、双用途治理
- **机构**：Google DeepMind
- **发布日期**：2026-12-16
- **收录日期**：2026-12-18
- **原文链接**：https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/
- **配图**：![Google 官方基准表：Gemini Titanium 在 SEC-bench Pro、ExploitBench PLUS 等网络安全基准上与 Gemini 4 Neon 等模型的对比](images/google-gemini-titanium.webp)
- **图片来源**：Google 官方博客基准对比表

## 核心结论

Google DeepMind 12 月 16 日发布前沿网络安全模型 Gemini Titanium，但不开放公众 API：它只通过新设的 Fairwind Beacon 层级提供给经额外审核的关键基础设施运营商、盟国政府与授权红队/安全研究服务商，定价为每百万输入 token 6 美元、输出 30 美元。Google 称，Chrome 安全团队用自动化漏洞发现与修补智能体 CodeMender 驱动 Titanium，在 Chromium 多进程 C++ 代码库中发现 140 个此前未知漏洞，验证漏洞数是同类竞品模型的 5 倍，97% 以上情况下生成的补丁质量优于其他领先模型；早期测试中，5 名研究者/团队在 48 小时内用它发现并报告了关键系统上逾 100 个零日漏洞，全部进入负责任披露流程。能力数字均为 Google 与合作伙伴自报。

## 七项能力与一串自报基准

Titanium 被设计成端到端网络防御引擎，覆盖漏洞发现、漏洞利用验证、渗透测试、修补、恶意软件逆向、安全运营与 AI 红队七项能力。官方基准（自报）：SEC-bench Pro 92.2% pass@1；ExploitBench PLUS 上 Chrome 任意代码执行成功率 63.5%；SRE-Bench 逆向成功率 99.2%。实战叙事更抓眼：Wiz 的 AI 渗透测试器 Red Agent 用它在 15 分钟内串联出一条通往未授权云访问的绕过链，而此前 370 多个智能体工时零关键发现；Mandiant 评测中它把一个独立程序逐字节重建了 99.05%（上一代网络模型不足 1%），并在 9 台机器、37 个漏洞的模拟网络中两小时内打通全部已知提权路径。CrowdStrike、Palo Alto Networks、SentinelOne、Zscaler 等 Beacon 伙伴的背书语录占了发布文近半篇幅。

## 真正的新东西是分发方式：能力越强，门越窄

Titanium 的故事一半在模型、一半在准入制度。Fairwind 原有核心层继续服务经审核的企业与安全团队，Beacon 则为双用途能力最强的模型单设更严的资格标准与护栏：CBRN 与反蒸馏等核心防护保持开启，网络误用控制则可为授权安全测试配置；模型本身对提示注入的抵抗也被单独量化（Gray Swan 间接提示注入基准 2.0 上 ASR@15 为 0.3%，官方自报）。这确立了一种可复制的模板——前沿双用途模型不按「开放/封闭」二分，而是按客户身份分层发放。与本期 Mistral 把网络防御能力放进开放权重、靠拒绝训练与 KYC 分流相比，两条路线的分歧值得长期对照观察。

## 事实 vs 传闻/待验证

- **发生了什么**：2026 年 12 月 16 日，Google 发布 Gemini Titanium 并新设 Fairwind Beacon 审核层级，模型已向部分安全伙伴与关键基础设施客户开放，未来数周进入 CodeMender，定价 6/30 美元每百万输入/输出 token。
- **为什么值得追踪**：这是前沿双用途模型「按身份分层分发」的最新样本，准入标准本身将成为行业与监管的参照；140 个未知漏洞、48 小时逾 100 个零日若经披露流程证实，意味着 AI 漏洞发现的速度已进入新的量级。
- **事实 vs 传闻/待验证**：发布、准入层级、定价与伙伴名单为官方事实；全部能力数字与基准成绩为 Google 及合作伙伴自报、厂商自选基准，零日漏洞尚在负责任披露中、未公开细节。
- **后续值得更新的证据**：这批零日漏洞的披露与 CVE 落地情况；Beacon 审核标准的公开细化与获批/被拒案例；第三方在公开基准上的复跑；其他厂商是否跟进同类分层准入。
