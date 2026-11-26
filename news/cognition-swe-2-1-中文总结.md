# Cognition 发布 SWE-2.1：Terminal-Bench 从 24.2 升至 50.0，网络安全分 80%

- **分类**：新闻 / 编码模型、Agent
- **机构**：Cognition
- **发布日期**：2026-11-24
- **收录日期**：2026-11-25
- **原文链接**：https://cognition.com/blog/swe-2-1
- **配图**：![Cognition SWE-2.1](images/cognition-swe-2-1.webp)

## 核心结论

2026 年 11 月 24 日，Cognition 发布 Devin 背后的编码模型 SWE-2.1，称其在 Kimi K3 基础上以纯强化学习训练。公司自报分数较 SWE-2 大幅提升：Terminal-Bench 4.1 从 24.2% 升至 50.0%，FrontierCode 2.0 从 24.1% 升至 41.3%，ExploitBench 从 36.1% 升至 80.0%。同时推出与 Cerebras 合作的 Ultrafast 版（称生成速度快 10 倍、约 600 tokens/秒）及面向防御性安全工作的 SWE-2.1 Cyber 版。编码 Agent 的长程任务与攻防能力是当前竞争焦点，这一翻倍式提升若属实，将直接影响 Devin 的产品竞争力；但分数均为公司自报，且同表显示 Claude Opus 5.5 在 Terminal-Bench（65.8%）上仍领先，需注明未独立核验。

## 三个版本各管什么

SWE-2.1 本体是 Devin 的默认编码模型，主打长程任务：Cognition 称训练覆盖了软件工程、科学计算、性能工程与网络安全等多类长短程任务，目标是让模型在“以分钟到小时计”的自主工作里保持稳定。Ultrafast 版是与 Cerebras 合作的同模型高速版本，生成速度约 600 tokens/秒、为标准版的 10 倍，卖的是交互体验而非更高的分数。Cyber 版则放宽了安全限制，面向防御性安全工作（找漏洞、做扫描），随 Devin Security 推出——双用途能力值得留意：同一份攻防能力，既可用于防守，也可能被滥用。

## 分数要怎么读

Terminal-Bench 从 24.2% 到 50.0% 的翻倍很显眼，但要放在两点背景里读。第一，分数是 Cognition 自己跑、自己公布的，评测方法与 SWE-2 的对照表都出自官方博客，第三方复测尚未出现。第二，Cognition 自己的对照表显示，Claude Opus 5.5 在 Terminal-Bench 4.1 上为 65.8%，仍高于 SWE-2.1 的 50.0%——SWE-2.1 追上的是自己的上一代，而不是全场第一。ExploitBench 80% 的网络安全分数同样是公司自报，且“找漏洞”能力的评测口径（ExploitGym 27.3% 的预期漏洞捕获率）与真实攻防场景仍有距离。Devin Pro/Max/Teams 用户可免费试用两周，之后再看留存与口碑。

## 事实 vs 传闻/待验证

- **发生了什么**：2026 年 11 月 24 日 Cognition 发布 SWE-2.1（Kimi K3 基础上的纯 RL 训练），以及 Ultrafast 与 Cyber 两个版本，在 Devin Desktop、Cloud 与 CLI 上线。
- **为什么值得追踪**：编码 Agent 的竞争已从“会不会写代码”进入“长程任务稳不稳、攻防行不行”的阶段，SWE-2.1 的分数与双版本策略是 Cognition 对这一竞争的回答。
- **事实 vs 传闻/待验证**：发布内容、三版本分工、基准分数均来自 Cognition 官方博客；分数为公司自报，未经独立核验；与 Opus 5.5 的对比数字同样出自 Cognition 的对照表。
- **后续值得更新的证据**：第三方对 Terminal-Bench 与 ExploitBench 分数的复测；Devin 用户的实际使用反馈；Cyber 版在防御性安全场景中的真实表现与滥用风险讨论；OpenAI、Anthropic 的编码模型回应。
