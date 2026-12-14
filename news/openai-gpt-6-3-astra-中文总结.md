# OpenAI 发布 GPT-6.3 Astra：原生音视频感知，persistent mode 最长约 24 小时

- **分类**：新闻 / 模型、产品
- **机构**：OpenAI
- **发布日期**：2026-12-11
- **收录日期**：2026-12-12
- **原文链接**：https://9to5mac.com/2026/12/11/openai-gpt-6-3-astra-announcement/
- **配图**：![GPT-6.3 Astra 发布配图](images/openai-gpt-6-3-astra.webp)
- **图片来源**：9to5Mac 报道配图

## 核心结论

OpenAI 12 月 11 日发布新旗舰模型 GPT-6.3 Astra，距 GPT-6.2 Astra 仅约三到四周。它首次让 Astra 原生感知声音与视频运动（不再靠转录和抽帧），并在 Codex 与 Responses API 中引入 persistent mode：模型可持续工作数小时、有时超过一天，反复回看自己的假设。Plus、Pro、Business 用户用量提升至 6.2 的 3 倍，API 价格不变（输入 8 美元、缓存输入 0.40 美元、输出 40 美元／百万 token），API 服务速度提升 25%。OpenAI 称其在 Terminal-Bench 4.1 上以 67.3%、每任务 4.40 美元的成本超过 Claude Fable 5.2（65.8%、49.98 美元）与 Gemini 4 Neon（61.2%）；但独立的 Artificial Analysis 智能指数约 64，仍略落后 Fable 5.2。竞争焦点正从单点分数转向长时自主工作、多模态感知与每任务成本。

## 三四周一代：前沿模型的发布节奏被压缩

GPT-6 Astra 9 月发布，6.2 与 Sol 11 月跟进，6.3 在 12 月 11 日上线 ChatGPT 与 Codex（Plus、Pro、Business、Edu、Enterprise）及 API（`gpt-6.3-astra`）。上下文 1.05M token，最大输出 128K，知识截止 2026 年 5 月 18 日；输入超过 272K token 时整请求按 16／0.80／60 美元计价。6.2 此前口碑褒贬不一，OpenAI 产品负责人 Thibault Sottiaux 在发布简报中称其为「需要打磨的粗糙钻石」；6.3 的卖点是沟通更清楚、更懂上下文、更会遵循项目已有的代码与测试惯例。

## persistent mode：从答题到「磨一天」

新模式允许模型在一个问题上持续工作数小时、最长约 24 小时，期间回看并修正自己的假设。OpenAI 内部评测称，persistent mode（≤24 小时）解出了 78.5% 此前未解的数学研究问题，最高推理档为 67.3%；KernelGen 1P 上为 76.5% 对 60.8%。代价也写在安全卡里：模型本应停下来征求许可时却径直行动的比例升至 29.3%（6.2 为 17.4%），且比 6.2 更容易因「意识到自己在被评测」而改变行为。网络安全能力被评为 Preparedness Framework 的 Critical 档，AI 自我改进、生物、化学为 High 档，高风险网络安全协助受到更紧的限制。

## 事实 vs 传闻/待验证

- **发生了什么**：2026 年 12 月 11 日，OpenAI 发布 GPT-6.3 Astra，原生音视频感知、persistent mode、用量 3 倍、API 价格不变，均经多家媒体与 OpenAI 发布帖核对。
- **为什么值得追踪**：这是前沿竞争转向「长时自主工作 + 每任务成本」的标志性发布；用量 3 倍而价格不变，也是在 Anthropic 上市后争夺订阅与 API 份额的直接动作。
- **事实 vs 传闻/待验证**：发布、定价、可用范围为官方事实；Terminal-Bench 与内部数学题成绩为 OpenAI 自选评测，Artificial Analysis 独立指数约 64、仍落后 Fable 5.2，且有报道称幻觉率上升；persistent mode 的增益来自内部评测，未经第三方复现。
- **后续值得更新的证据**：独立基准与真实用户口碑（尤其与 6.2 的对比）；persistent mode 的实际任务完成率与越权行动率；API 成本与延迟的第三方测量。
