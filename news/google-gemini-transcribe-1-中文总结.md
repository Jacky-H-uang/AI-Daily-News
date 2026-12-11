# Google 发布 Gemini Transcribe 1 与 Transcribe Live 1：语音转录更快、更准、更便宜

- **分类**：新闻 / 模型、语音
- **机构**：Google
- **发布日期**：2026-12-10
- **收录日期**：2026-12-11
- **原文链接**：https://the-decoder.com/google-releases-gemini-transcribe-1-and-gemini-transcribe-live-1-with-lower-prices-and-fewer-errors/
- **配图**：![Artificial Analysis 语音识别榜单对比图](images/google-gemini-transcribe-1.webp)
- **图片来源**：The Decoder 报道配图（Artificial Analysis 榜单截图）

## 核心结论

Google 12 月 10 日发布两款语音识别模型：面向批量转录的 Gemini Transcribe 1 与面向实时流式的 Gemini Transcribe Live 1。两款均取代 Gemini 3.5 Transcribe 系列：Transcribe 1 非流式词错率 2.2%（Artificial Analysis 口径），转录速度为实时 145 倍，价格比前代低 36%；Live 1 流式词错率 2.6%（Artificial Analysis 第 3 名，Voice Arena 流式第 1），延迟 0.33 秒，价格低 29%。两款均支持最多 1000 个自定义词汇，已通过 Gemini API、Google AI Studio、Gemini for business 上线，并进入 Gemini 应用与 YouTube 自动字幕。语音转录是语音智能体、会议记录、客服等场景的底座，Google 这次把准确率、速度、价格三项同时推进，影响面远超开发者圈。

## 两款模型，各司其职

Transcribe 1 面向批量转录：支持最长 8 小时音频、93 种语言、词级时间戳，15 分钟以内的录音最多可分离 8 位说话人。它的非流式词错率降至 2.18%（比前代低 16%），在 Artificial Analysis 综合语音识别榜单上排名第 9，转录速度达到实时 145 倍，价格为每 1000 分钟 3.20 美元，比前代低 36%。Live 1 面向实时流式场景：88 种语言，针对语音智能体与 8kHz 电话音频优化，最终转录的词错率从 4.00% 降至 2.58%，在 Artificial Analysis 流式榜单上排名第 3、在 Voice Arena 流式榜单上排名第 1，结果在说话人停顿后 0.33 秒送达（前代为 0.40 秒），价格为每 1000 分钟 6.40 美元，比前代低 29%。值得一提的是，竞争对手如 MAI-Transcribe-2 与 Grok Voice Transcribe 2.0 的速度更快，但 Transcribe 1 能同时区分最多 8 位说话人，这是它在多人会议等场景里的差异化优势。

## 从“Gemini 3.5 Transcribe”到独立的 Transcribe 系列

命名上的变化同样值得注意：两款新模型不再沿用“Gemini 3.5 Transcribe”的命名，而是以独立的“Transcribe 1”系列发布。这显示 Google 在把语音能力做成一条独立产品线，而不只是 Gemini 主模型的一个附属功能。上线范围也印证了这一点：两款模型已向开发者开放（Gemini API、Google AI Studio），向企业开放（Gemini for business 的 API 与控制台），同时直接进入面向消费者的 Gemini 应用，为所有视频（含 Shorts）提供 YouTube 自动字幕，并逐步推广到 Chrome 与 Google Antigravity。语音转录一旦成为平台级能力，会议记录、语音智能体、客服质检等下游产品的成本结构都会随之改变。

## 事实 vs 传闻/待验证

- **发生了什么**：2026 年 12 月 10 日，Google 发布 Gemini Transcribe 1 与 Gemini Transcribe Live 1，取代 Gemini 3.5 Transcribe 系列；两款模型已通过 Gemini API、Google AI Studio、Gemini for business 上线，并进入 Gemini 应用与 YouTube 自动字幕。
- **为什么值得追踪**：语音转录是语音智能体、会议记录、客服等场景的底座，Google 把准确率、速度、价格三项同时推进，并把模型直接铺进 Gemini 应用与 YouTube 字幕，影响面远超开发者圈；独立的 Transcribe 系列命名也意味着语音能力正在成为 Google 的一条独立产品线。
- **事实 vs 传闻/待验证**：词错率、榜单排名、延迟与降价幅度均为 Google 官方说法 / 第三方榜单（Artificial Analysis、Voice Arena）口径，稿中已注明来源；Transcribe 1 词错率 2.2% 与 Live 1 词错率 2.6% 为四舍五入后的数值，精确值分别为 2.18% 与 2.58%。
- **后续值得更新的证据**：第三方在真实场景（带口音、多人重叠、电话音质）下的实测词错率；Chrome 与 Antigravity 的接入进度；OpenAI、xAI 等竞品语音转录模型的回应。
