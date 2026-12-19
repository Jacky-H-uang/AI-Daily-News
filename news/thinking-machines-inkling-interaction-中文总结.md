# Thinking Machines Lab 发布 Inkling Interaction：边聊边看边分叉干活，实时模型把「何时开口」也学进模型

- **分类**：新闻 / neo labs、实时多模态模型、语音智能体
- **机构**：Thinking Machines Lab
- **发布日期**：2026-12-17
- **收录日期**：2026-12-19
- **原文链接**：https://thinkingmachines.ai/news/inkling-interaction/
- **配图**：![Thinking Machines Lab 官方发布页封面：用户戴耳机与 Inkling Interaction 实时协作](images/thinking-machines-inkling-interaction.webp)
- **图片来源**：Thinking Machines Lab 官方发布页封面图

## 核心结论

Thinking Machines Lab 12 月 17 日发布 Inkling Interaction 并开放美国免费 playground、Interaction API 等待名单。这是其 5 月「interaction models」研究预览的落地版：模型约 410B 总参数、11.6B 激活参数，属 Inkling 2 家族，持续听、看、说，自己决定何时插话、何时保持安静；需要干活时用 fork-based parallel decoding 分叉出短命分支去调工具或启动后台会话，主对话流不中断。官方称其在 Artificial Analysis 的 Speech to Speech Index 上独立模式 86.9 分、加 Inkling 2 后台后 87.4 分，高于 Gemini 4 Live 的 86.6 与 GPT-Live-1 + Astra 的 83.6——分数为官方转述的第三方评测，playground 实际后台是更小的 Inkling 2 Small，体验与榜单口径并不完全一致。

## 不是更快的语音助手，而是把交互时机做进预训练

多数实时语音系统靠外部脚手架决定轮次，Inkling Interaction 把「说什么」和「何时说」拆成两个预训练损失项分别建 scaling law：全双工数据扩到 400B token，音频 token 率从 20Hz 降到 10Hz（每 200ms 一帧、输入输出各 2 个音频 token），同等 token 预算可多训约 1.5 倍音频；之后再用 500B token 做长上下文 mid-training，覆盖视频对话、STEM 语料、通用智能体与多语言对话。后训练则用窄场景监督教它意图感知：按语境变延迟、多人场景、被 steer 时切换翻译/记笔记等模式、异步调工具。官方坦承实时数据里的幻觉——包括「在事情发生之前就反应」的时间幻觉——比轮次数据难查得多，这是他们在 SFT 里重点压的。

## Fork 分叉：主对话不停，后台任务并行跑

架构上最值得看的是并行解码：任意 micro-turn 都能分叉一个带 stateful harness 的分支，分支直接调工具或开更长的后台会话，结果一回来就并回主线；分叉是同一 radix tree 的引用，不复制、不重读已生成的调用，官方称「模型只花一个 token，分叉去把调用写完」。这让它同时管多个短、长程任务并互相协调，自称是「实时 harness，全双工不只在语音、也在 agency」。他们把 forking 支持贡献回了 SGLang（两个 PR），另用异步上下文压缩撑长会话、投机解码压帧延迟。演示覆盖 Brilliant 家教 Koji 及时纠错、Abridge 医疗助手只在被叫时开口（合成数据、非 HIPAA 合规）、边聊边生成图表/3D/网页、MCP 实时控制小机器人（MCP 只走 API、playground 不开放）。

## 榜单好看，限制也写得很直白

官方表里，独立模式在 τ-Voice 2.0 得 78.9、加后台跳到 88.4；τ-Banking 独立只有 12.4、加后台 34.0，说明最难的多步任务仍靠后台推理模型。实时翻译 mTEDx 上延迟最短、质量略逊于专用模型 Gemini 4 Live Translate，落在分数-延迟 Pareto 前沿；Big Bench Audio 清晰问题约 0.5 秒开始作答。限制一节同样具体：工具调用常等用户说完才启动（RL 里在「快」与「别乱调」之间偏向等）、独立模式长依赖链（几十次调用）会丢依赖、playground 视频只有 1 FPS 会漏快速动作、文字看不清时会幻觉而非承认。开放口径也收紧：仅美国 18 岁以上、需验证支付方式、每天 15 次每次 6 分钟、生成物会话结束即消失不可导出，API 先给 design partners。

## 事实 vs 传闻/待验证

- **发生了什么**：2026 年 12 月 17 日，Thinking Machines Lab 发布 Inkling Interaction（约 410B/11.6B 激活），开放美国免费 playground 与 Interaction API 等待名单，API 已给一小批 design partners 预览。
- **为什么值得追踪**：这是 Mira Murati 的 neo lab 把「交互本身即模型」从研究预览推到可试用产品的节点；fork 并行解码若成立，实时模型就从聊天界面升级为能边聊边调度多个智能体的 harness，直接对标 Google Gemini Live 与 OpenAI 实时线。
- **事实 vs 传闻/待验证**：参数、数据规模、开放范围与限制为官方事实；86.9/87.4 等榜单分数为官方转述 Artificial Analysis 及自测（表中带 * 者为自测），且 playground 后台（Inkling 2 Small、低推理）与榜单后台（Inkling 2、中推理）不同，分数不能直接当 playground 体验。
- **后续值得更新的证据**：Interaction API 向所有人开放的时间与定价；第三方独立复跑语音智能体基准；非美国地区开放；1 FPS 以上帧率与长工具链在 API 版的实际表现；design partners 的真实部署案例。
