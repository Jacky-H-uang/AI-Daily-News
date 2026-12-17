# Google 发布 Gemini Live 1 与 Live Duplex 1：首个能同时看、听、说的全双工模型登场

- **分类**：新闻 / 大模型、实时语音、多模态交互
- **机构**：Google DeepMind
- **发布日期**：2026-12-16
- **收录日期**：2026-12-17
- **原文链接**：https://deepmind.google/models/gemini-audio/live-dialogue/
- **配图**：![Gemini Live 1 与 Gemini Live Duplex 1 官方发布图](images/gemini-live-duplex-1.webp)
- **图片来源**：Google 官方发布图（经 9to5Google 报道转载）

## 核心结论

Google DeepMind 12 月 16 日发布两个实时音视频对话模型：Gemini Live 1 与 Gemini Live Duplex 1，二者共享在 Gemini 4 Live 之上升级的底座——距 12 月 2 日 Gemini 4 Live 发布仅 14 天，命名也随之换代。分工很明确：Live 1 是面向全球规模语音智能体的生产级模型，支持 70 多种语言、2000 多种声音，Tau-Bench 3.0 Voice 任务完成率从 79.2% 升至 88.0%，即日起进入 Gemini 应用移动端 Gemini Live 并在 AI Studio 与 Live Interactions API 开放；Duplex 1 则是 Google 首个全双工模型，能同时看、听、说——边看摄像头或屏幕边说话、主动插话纠错、给出「嗯哼」式附和，主要为英语优化，目前只面向开发者（AI Studio 与 API，实验状态）。在 Artificial Analysis 的 Speech-to-Speech Index 上，Duplex 1 空降第 1、Live 1 升至第 3；Duplex 1 在 Full-Duplex-Bench v1.5 上平均 88.4%。

## 从轮流说话到共享话语权

过去的语音助手是「对讲机」：你说完它才说。Duplex 1 把入站音频、实时视频与自身语音织进一条连续流，于是它能在你思考出声、说到一半停顿、随口附和时不丢思路，也能反过来主动打断——抓你的错误、在辩论中回嘴、头脑风暴时即时反应；说话时眼睛也不闭，持续看着你展示的画面。这改变的不只是自然度，而是交互范式：模型从「被调用的工具」变成「在场的协作者」，代价是持续音视频流的成本与隐私边界——按会话时长计费、旁观者音视频会被捕获，Google 文档明确不建议常开。Live 1 则走另一条路：更稳的声音、长对话一致性、边思考边调用多步工具时更顺滑的旁白，服务的是客服与电话智能体的规模化部署；隐式上下文缓存对缓存输入 token 给 95% 折扣，直接压低长会话成本。

## 14 天换一代，语音赛道进入周更节奏

值得注意的还有节奏本身：12 月 2 日刚发 Gemini 4 Live，12 月 16 日就以新命名体系替换，Google 明说这是「音频模型新纪元、研究在加速」。对开发者意味着选型要分清两条线——要多语言、高并发、进生产选 Live 1（GA，128k 输入 token）；要重叠对话与实时视觉协作选 Duplex 1（实验，64k，主要英语、并发上限低得多）。基准排名来自 Artificial Analysis 与 Hume 等第三方榜单，但数字仍由 Google 转述，真实场景的打断处理、方言与噪声鲁棒性要等开发者实测。

## 事实 vs 传闻/待验证

- **发生了什么**：2026 年 12 月 16 日，Google DeepMind 发布 Gemini Live 1（生产级、70+ 语言、进 Gemini 应用）与 Gemini Live Duplex 1（首个全双工、边看边听边说、开发者实验版），均可在 AI Studio 与 Live Interactions API 使用。
- **为什么值得追踪**：全双工把实时语音从轮流问答推向共享话语权的协作，叠加 14 天一代的迭代速度，语音智能体的能力与成本曲线都在快速移动，直接影响客服、陪伴与具身交互的产品形态。
- **事实 vs 传闻/待验证**：发布、可用性与规格为 Google 官方事实；基准名次与分数（Speech-to-Speech Index 第 1/第 3、Tau-Bench 88.0%、Full-Duplex-Bench 88.4%）为公司转述的第三方评测，未见独立复核；Duplex 1 何时进消费端应用未公布。
- **后续值得更新的证据**：开发者对 Duplex 1 打断/附和质量与延迟的实测；非英语语言的表现补齐进度；Live 1 在 Gemini 应用的实际推送覆盖；按分钟计费下长会话的真实成本。
