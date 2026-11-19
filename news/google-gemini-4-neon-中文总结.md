# Google 发布 Gemini 4 Neon：补上 Gemini 4 的“中间档”，同步进 GitHub Copilot

- **分类**：新闻 / 模型发布
- **机构**：Google / Google DeepMind
- **发布日期**：2026-11-18
- **收录日期**：2026-11-19
- **原文链接**：https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/
- **配图**：![Gemini 4 Neon 发布](images/google-gemini-4-neon.webp)

## 核心结论

Google 11 月 18 日发布 Gemini 4 Neon，定位在旗舰 Carbon 与日常款 Hydrogen 之间：面向复杂软件工程、知识工作与科学流程，主打“前沿级智能 + 快速完成端到端任务”。定价为每百万输入 token 3 美元（缓存输入 0.15 美元，95% 折扣）、每百万输出 token 15 美元，上下文窗口 100 万 token。Google 称 Neon 每任务成本比 Carbon 低约 32%，在 Artificial Analysis Intelligence Index 上排名第 3（61 分），并在 CursorBench 4.1 上得 65.4%。上线范围：Gemini API（Google AI Studio 付费层）、Gemini for Business（API 与模型下拉菜单）、Antigravity（付费 Pro/Ultra 订阅者）与 Gemini App（Pro/Ultra 订阅者）；同日 GitHub 也宣布 Neon 在 Copilot 中正式可用（Pro+、Max、Business 与 Enterprise 计划）。一个单独的网络安全调优版本将通过 Fairwind Program 在未来几天内提供给受信任的防御者，而非全面开放。这是四周内第四款 Gemini 4 家族成员：Argon 与 Carbon 于 11 月 10 日广泛上线，Hydrogen 于 11 月 12 日发布（11 月 13 日已推），Neon 补上了价格与能力之间的空档。

## 定价与定位：按任务成本讲故事

Neon 的发布方式值得注意：Google 没有只报 token 单价，而是把叙事放在“每任务成本”上。按 token 计价，Neon（3/15 美元）比 Hydrogen 贵、比 Carbon 便宜；但 Google 称它完成任务的综合成本比 Carbon 低 32%，理由是模型在较少步骤内完成复杂工作。官方博客由 Google DeepMind 高级副总裁、Google 首席 AI 架构师 Koray Kavukcuoglu 署名发布，强调 Neon 支持四个可配置的思考级别，可处理电子表格、PDF、图表、音频与视频，并能调用 Google Search、Maps、运行代码与搜索文件；但它不生成图像与音频。需要写清的边界：Neon 目前只向付费用户开放，Google 未说明是否、何时进入免费版 Gemini 或 Search 的 AI Mode；Carbon 的介绍期 API 定价将于 11 月 30 日结束，届时价格体系可能再变；Artificial Analysis 第 3 名与 CursorBench 65.4% 均为发布方引用的榜单成绩，未经独立复核。

## 事实 vs 传闻/待验证

- **发生了什么**：Google 11 月 18 日发布 Gemini 4 Neon，定价 3/15 美元每百万 token，100 万 token 上下文；上线 Gemini API、Gemini for Business、Antigravity 与 Gemini App；同日进入 GitHub Copilot。
- **为什么值得追踪**：Gemini 4 家族四周内连发四款，Neon 的“中间档”定位说明 Google 正在把模型选择从“旗舰 vs 便宜”细化为按任务成本分层的货架；它同步进入 Copilot，意味着 Google 的模型正在微软的开发者工具里与自家模型同台竞争。
- **事实 vs 传闻/待验证**：发布日期、定价、上下文窗口与上线范围来自 Google 官方博客，已核对；Artificial Analysis 第 3 名、比 Carbon 低 32% 的每任务成本、CursorBench 65.4% 均为 Google 方面引用的成绩，未经独立验证；有报道称 Neon 将取代 Argon、Gemini 3.1 Pro 将下线，Google 官方博客未作此表述，本文不采信。
- **后续值得更新的证据**：独立榜单上的稳定排名与实际任务成本；免费用户与 AI Mode 的开放时间；11 月 30 日 Carbon 介绍价结束后的价格变化；Fairwind 网络安全版本的实际覆盖范围。
