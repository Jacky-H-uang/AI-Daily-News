# Google 发布 Gemini Helium：同价替换 Hydrogen，把便宜快的子智能体层做成默认

- **分类**：新闻 / 大模型发布、智能体基础设施
- **机构**：Google（Google DeepMind）
- **发布日期**：2026-12-18
- **收录日期**：2026-12-21
- **原文链接**：https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/
- **配图**：![Google 官方 Gemini Helium 评测对比表](images/google-gemini-helium.webp)
- **图片来源**：Google 官方博客原文评测表

## 核心结论

Google 12 月 18 日发布 Gemini Helium，定价与上一代 Hydrogen 相同——每百万输入 token 1.50 美元、输出 7.50 美元，1M token 上下文——但官方称默认 thinking 档就能匹配 Hydrogen 最高档的智能分，输出 token 还少 40% 以上。它同步滚动上线 Gemini API、AI Studio、Antigravity、Gemini for business、Gemini app，以及 AI Pro/Ultra 订阅用户的 Search AI Mode，并成为新版 Gemini agent 的默认模型。Artificial Analysis Intelligence Index v5.1 上 Helium xhigh 档 55 分（Hydrogen 50 分），Zapier AutomationBench v1.5 52.0%。这不是一次旗舰秀肌肉，而是把「高频、并行、便宜」的子智能体执行层整体换代。

## 定位写得很直白：给子智能体和日常任务，不抢旗舰的活

官方把 Helium 的主场定义为 high-volume workloads、parallel subagents 和复杂日常任务：范围明确的改代码、修 bug、后端 PR、UI 迭代、代码库调查这类「量大、单步不难、但要稳」的活，由它端到端做；更大的 Gemini Neon 负责规划和协调开放式难题，Helium 在旁边并行跑研究、查文件和实现。Code Arena WebDev 榜上它比 Hydrogen 高 56 分（1,755 vs 1,699），并成为前十里最快的模型。企业侧的 AA-Briefcase xhigh 档排第 4（1,753 Elo，比 Hydrogen 高 190），HLE-Diamond 64.7%（Hydrogen 58.8%），Agents' Last Exam 74.3%（67.3%），GraphWalks 长上下文（256k–1M）从 58.5% 跳到 86.8%——长文档和多媒体材料的准确率是这次最扎眼的单项增益。

## 「纪律」成了卖点：少乱改、少编造、少返工

除了分数，Google 这次反复强调执行纪律。内部评测里，相比 Hydrogen，Helium 未经要求擅自做的动作减少一半以上，编造说法接近减半，编辑前会先标出未核实细节和风险假设；内部 live coding 测试中重复读文件减少 54%，开发者取消或回退其编辑的次数少 40%，medium thinking 档估计成本降 20%–30%，xhigh 档编程轮次最快快 2 倍。Arena Agent Arena Index 上 xhigh 1,284 分（Hydrogen 1,265），完成任务的中位时间少 43%、中位成本低 17%，以约一半的中位单任务成本（1.25 美元 vs 2.42 美元）匹配更大模型的表现。安全侧，Gray Swan 生物红队评测里成功攻击约为 Hydrogen 的三分之一，良性研究生级科学问题的误拒率也更低（3.9% vs 6.3%）；内部评测中它在不可能任务上绕限制的尝试减半，抄近路的编程任务占 1.2%（Hydrogen 3.2%），多步智能体运行中出现不对齐动作的比例低于千分之一。

## 五档 thinking 回归，minimal 档专门给路由和高吞吐

API 侧恢复了 minimal thinking 档，开发者现在有 minimal/low/medium/high/xhigh 五档可选。Google 说这是听了反馈加回来的，目的是让延迟敏感的路由和高吞吐负载能从更早的 Flash 模型迁到 Helium——也就是说，Helium 不只要接 Hydrogen 的活，还想把 Flash 那一层的量也吃下来。各 thinking 档上它在 AA Intelligence Index 都高于 Hydrogen，意味着同一模型内部用档位换速度/成本的曲线整体上移，团队可以按任务分档而不是按模型分工。Gemini app 侧则强调多步待办、工具调用的完成率和回复的「有据可依」，Helium 作为新 Gemini agent 的默认模型，等于把这层能力直接推给普通用户。

## 事实 vs 传闻/待验证

- **发生了什么**：2026 年 12 月 18 日，Google 发布 Gemini Helium，同价替换 Hydrogen（1.50/7.50 美元每百万 token、1M 上下文），在 API、AI Studio、Antigravity、企业版、Gemini app 和 Search AI Mode 滚动上线，并成为新 Gemini agent 的默认模型，API 恢复 minimal thinking 档。
- **为什么值得追踪**：大厂把「便宜快的子智能体模型」做成默认层且不涨价，直接改变多智能体并行执行的成本结构；如果默认档的实际质量真能顶替上一代最高档，智能体应用的单位任务成本会再降一截，编排层（谁规划、谁执行）的分工也会更清晰。
- **事实 vs 传闻/待验证**：定价、上线范围、五档 thinking 为官方事实；AA Index 55 分、AutomationBench 52.0% 为第三方指数由官方引用；「少 40% 输出 token、成本降 20%–30%、取消/回退少 40%、快 2 倍」等均为 Google 内部测试自述，未独立核验，且内部 live coding 的任务分布未公开。
- **后续值得更新的证据**：第三方在真实代码库上对 Helium 默认档 vs Hydrogen 最高档的独立复测；API 实际延迟与账单 token 量的用户侧报告；minimal 档在路由场景的准确率；Helium 成为 agent 默认模型后 Gemini agent 的任务完成率变化。
