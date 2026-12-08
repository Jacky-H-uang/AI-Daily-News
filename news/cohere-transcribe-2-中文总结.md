# Cohere 发布开源语音识别模型 Transcribe 2，登顶开源 ASR 榜

- **分类**：新闻 / 开源模型、语音识别
- **机构**：Cohere（加拿大）
- **发布日期**：2026-12-07
- **收录日期**：2026-12-08
- **原文链接**：https://cohere.com/blog/transcribe-2
- **配图**：![Cohere Transcribe 2 榜单图](images/cohere-transcribe-2.webp)
- **图片来源**：Cohere 官方博客配图（Figure 1：Hugging Face Open ASR Leaderboard 英文榜单，词错率越低越好）

## 核心结论

Cohere 12 月 7 日发布 Transcribe 2（20 亿参数）与 Transcribe 2 Nano（4.5 亿参数）两个开源权重语音识别模型，Apache 2.0 协议，支持 14 种语言（含中文），新增词级时间戳、自动语言检测与逐字/清洁两种转录模式。据 Cohere，Transcribe 2 在 Hugging Face Open ASR Leaderboard 英文 7 个数据集平均词错率 4.39%，为开源模型第一、总体第三；Nano 以四分之一体积达到上一代 2B 模型的精度。语音识别是 agent 落地的关键一环，开源模型在精度上追平甚至超过商业 API、且可本地或私有云部署，对医疗、律所、客服等数据不出域的场景意义重大。

## 精度对位：开源追平商业 API

Transcribe 2 的官方评测覆盖了多个维度。英文 7 数据集平均词错率 4.39%，较上一代 Cohere Transcribe（2026 年 3 月）降低 1.87 个百分点，较 OpenAI Whisper large-v3 低 3.45 个百分点；六种欧洲语言平均词错率 2.55%，略优于微软 MAI-Transcribe-2（2.79%），但仍高于 ElevenLabs Scribe v3（2.45%）。FLEURS 14 种语言平均词错率 2.99%，较 Whisper large-v3 与英伟达 Nemotron 3.5 Transcribe 低 40% 以上。噪声与远场场景下，CHiME-6 词错率 13.26%，较 ElevenLabs Scribe v3 低 38%、较 Whisper large-v3 低 35%。Nano 版本英文平均词错率 5.22%，在英文榜上超过 ElevenLabs Scribe v3 与 Mistral Voxtral Mini Transcribe 3。Cohere 还做了人工 head-to-head 评测，称评测者在所有开源对比中都更偏好 Transcribe 2 的英文转录，部分商业模型亦在其后。

## 事实 vs 传闻/待验证

- **发生了什么**：2026 年 12 月 7 日，Cohere 发布开源权重语音识别模型 Transcribe 2（2B）与 Transcribe 2 Nano（450M），Apache 2.0 协议，支持 14 种语言、词级时间戳、自动语言检测与逐字/清洁模式；据官方数据，Transcribe 2 登顶 Hugging Face Open ASR Leaderboard 开源第一。
- **为什么值得追踪**：语音转录是 agent 与语音助手的基础设施；开源模型在多项基准上逼近甚至超过商业 API，意味着企业可以在不牺牲精度的前提下把语音数据留在本地，这对受监管行业尤其重要；同时与微软 12 月 3 日的 MAI-Transcribe 2.5 形成开源与闭源的直接对位。
- **事实 vs 传闻/待验证**：模型规模、语言数、协议与榜单成绩均来自 Cohere 官方博客，可核实；但全部基准数字均为 Cohere 自行报告与选定的评测组合，人工评测的样本与方法未完全公开，独立复现结果尚未出现。
- **后续值得更新的证据**：Hugging Face 榜单的独立更新与第三方评测；社区在真实会议、客服录音等场景下的实测反馈；vLLM/SGLang 等推理框架的适配进展；与 MAI-Transcribe 2.5、Whisper 后续版本的横向对比。
