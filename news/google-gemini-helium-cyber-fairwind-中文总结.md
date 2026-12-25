# Google 把 Gemini Helium 网安版开放给 Fairwind 审核账户：补丁能力近 Neon、成本减半

- **分类**：新闻 / 大模型产品
- **机构**：Google DeepMind
- **发布日期**：2026-12-23
- **收录日期**：2026-12-25
- **原文链接**：https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/?ref=christos.studio
- **配图**：![Gemini Helium 网安版官方评测表](images/google-gemini-helium-cyber-fairwind.webp)
- **图片来源**：Google 官方博客 Helium for cybersecurity 评测图

## 核心结论

Google 12 月 23 日更新 12 月 18 日的 Gemini Helium 发布帖，宣布 Gemini Helium for cyber 向所有已获批的 Fairwind Program 账户开放：为授权防御工作配置，主打高吞吐安全任务与并行子智能体，与更重的 Gemini Neon for cyber、Gemini Titanium（经 Fairwind Beacon）分工——Helium 干量大活，Neon/Titanium 干深活。官方数字：漏洞补丁生成在 Collinear 的 CWE-bench v2 上 Pass@1 达 70.5%，几乎追平 Neon 的 70.7%，成本约一半；Web 渗透测试在 WebExploitBench v1.2 上平均漏洞召回 47.2%。接入方式是 Gemini for business 的 API，CodeMender 与 Wiz Red Agent 接入「即将推出」；网安版未公布单独定价（基础版 Helium 为输入 1.50 美元、输出 7.50 美元/百万 Token，1M 上下文）。

## 安全模型分层：从单点旗舰到「量产工兵 + 深挖专家」

这条新闻的看点是分工而非单点分数。防御侧的真实工作量在扫描、分诊、批量打补丁与复核——这类任务不需要最强模型，需要的是便宜、快、可并行。Helium for cyber 正是补上这一层：经审核的团队可大规模跑补丁生成与 Web 渗透复核，把 Neon/Titanium 留给真正难的个案。Google 同时强调护栏：间接提示注入基准上攻击成功率仅 1.3%（同级最低），并保留滥用监控日志等 Fairwind 准入条件——能力放宽（为授权防御放松部分限制）与准入审核是打包出售的。

## 门槛写在明处：只有审核账户，价格未公布

与基础版 Helium 全面铺开（Gemini API、AI Studio、Gemini app 等）不同，网安版只对 Fairwind 获批账户开放，申请要走 Google Cloud 客户团队；公众与普通订阅用户用不到。网安版定价未公布，「成本减半」是相对 Neon 的官方说法而非价目表。想评估的团队先要过审核这一关。

## 事实 vs 传闻/待验证

- **发生了什么**：2026 年 12 月 23 日 Google 宣布 Gemini Helium for cyber 向已获批 Fairwind 账户开放（Gemini for business API），定位高吞吐防御任务与并行子智能体，CodeMender/Wiz Red Agent 接入待推出。
- **为什么值得追踪**：前沿实验室把网安模型做成「分层产品线 + 审核准入」的模式日趋成型；低成本层补丁能力逼近旗舰层，会改变安全团队的模型选型账本。
- **事实 vs 传闻/待验证**：开放范围与接入方式为官方事实；70.5%、47.2%、1.3% 等均为 Google 公布的评测口径，未独立复现；网安版价格未公布，不要用基础版价格推断。
- **后续值得更新的证据**：Fairwind 实际审批速度与覆盖；CodeMender/Wiz 接入落地；第三方在真实代码库补丁任务上的复测；网安版定价公布。
