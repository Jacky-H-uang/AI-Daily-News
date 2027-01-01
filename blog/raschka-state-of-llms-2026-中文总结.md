# 2026 年 LLM 全景：五线并进，开源与闭源的差距稳定在 3–6 个月

- **分类**：博客 / 年度技术综述
- **作者**：Sebastian Raschka（Ahead of AI）
- **发布日期**：2026-12-31
- **收录日期**：2027-01-01
- **原文链接**：https://magazine.sebastianraschka.com/p/the-state-of-llms-2026
- **配图**：![DeepSeek 与 Kimi 单任务成本对比](images/raschka-state-of-llms-2026.webp)
- **图片来源**：原文 Figure 5 成本对比图

## 核心结论

Sebastian Raschka 的年末综述认为，2026 年 LLM 的进步不是单一突破，而是架构效率、预训练、后训练、推理时扩展与 harness 工程五条线同时推进。开源权重与闭源前沿的差距并未消失，而是稳定在约 3–6 个月；真正的结构性变化是 KV cache 效率的提升，让百万 token 上下文与本地 agent 变得实际可用。这篇的价值在于带自有数据集、逐项给出数字与口径说明，而不是凭印象盘点。

## 开源发布创纪录，但前沿差距没有合拢

作者基于自建的 LLM Architecture Gallery 统计了 98 次重要开源权重发布，其中 12 月最密集；新玩家包括 Thinking Machines Lab 的 Inkling、Poolside 的 Laguna XS.2 与 Amazon 的 Ergo。用 Artificial Analysis Progress Index v1 测算，Kimi K3.1 Pro 得分 336.8，而闭源模型早在 9 月 1 日（Claude Fable 5.1）就已达到该水平，截至 12 月 23 日差距扩至 113 天；DeepSeek V4.1 Flash 1214 为 332.9 分、差距 152 天。本地可跑模型与前沿的平均差距约 11 个月（转引 Epoch AI 数据），Qwen3.8 27B 与 Muse Glimmer 1.5 均可在 48GB 内存的 MacBook Pro 上运行。

差距的另一面是成本：DeepSeek V4.1 Flash 1214 与 Kimi K3.1 Pro 在 Coding Agent Index 同为 49 分时，单任务成本仅 0.43 美元，约为 Kimi 2.94 美元的六分之一。也就是说，开源追赶的叙事在 2026 年更准确的表述是「晚几个月、便宜数倍」，而非「已经追平」。

## 架构共识：GQA 与 MoE 成默认，循环混合注意力翻倍

在作者统计的 110 个架构中，72 个（65.5%）使用 GQA（其中 34 个叠加滑动窗口），82 个（74.5%）使用 MoE；循环混合注意力（recurrent hybrids）在下半年占比翻倍至 40.0%。MLA 可把 KV cache 压至 MHA 的约 4% 且不掉分，这是百万级上下文变得经济的关键。Latent MoE 占比仍只有 15.9%，作者判断它会在 2027 年快速普及。

循环 Transformer（looped transformers）是下半年的新热点：5 个开源案例全部出现在下半年。作者在 MATH-500 全 500 题上实测 Inkling，发现循环次数越多、思考 token 越少且准确率越高，并预测 2027 年下半年 30–50% 的开源发布会采用循环结构——这条属于作者预测，尚待验证。

## 百万上下文成默认档位，预训练并未撞墙

下半年过半新模型原生支持超过 1M token 上下文。作者强调，config 里的上限不等于有效检索质量，但 128K 到 1M 已成为默认档位跃迁，直接服务于动辄消耗 100K–200K token 的 agent harness 会话。预训练一侧，报告了预训练规模的开源模型中位数从 2025 年的 14.8T token 升至 2026 年的 18.8T token（作者自注存在样本偏差）；OpenAI 内部代码预训练 loss 从 GPT-5.2 的 0.89 一年内降至 GPT-6.2 Astra 的 0.76，超过此前三年总降幅——作者据此判断预训练并未撞墙。

## 后训练与 harness 的贡献与预训练同量级

同一基座的 GLM-5.2 到 5.3 仅靠更多 RL 与更广任务集，在 DeepSWE 上 max 推理档再涨 25.2 个百分点；而同一模型换 harness 可造成 18.4 分与 1.9 分的差距。作者的归因是：后训练与 harness 的贡献已与预训练同量级。文末还系统介绍了决策模型（Jev、GLiDE 等）与 weight-space programming，并给出 5 条 2027 年预测。

## 事实 vs 传闻/待验证

- **发生了什么**：Raschka 发布 2026 年 LLM 年度综述，基于自建架构数据库与引用的第三方指数，论证「五线并进」、开源差距稳定在 3–6 个月、KV cache 效率是结构性变量。
- **为什么值得追踪**：架构占比、KV cache 经济学与五线归因框架都可直接引用；对做模型与多模态研究的人，这是一份带口径说明的年度坐标系。
- **事实 vs 传闻/待验证**：98 次发布、110 个架构占比等为作者自有数据集统计；113 天/152 天差距、成本对比基于 Artificial Analysis 指数测算；11 个月本地差距转引 Epoch AI；MATH-500 为作者实测；循环结构 30–50%、Latent MoE 普及等为作者预测，未经验证。
- **后续值得更新的证据**：2027 年开源发布中循环结构与 Latent MoE 的实际占比；Progress Index 口径下开源与闭源差距天数是否继续扩大或收窄；1M 上下文的有效检索质量评测。
