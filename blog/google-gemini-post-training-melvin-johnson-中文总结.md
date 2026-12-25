# Google 如何把 Gemini 拉回前沿：后训练负责人谈数据、配方、评估与 10 万工程师的反馈回路

- **分类**：博客 / 后训练工程、agent 行为、安全评估
- **机构/作者**：Google DeepMind（Melvin Johnson，Gemini 后训练 VP；Google 官方 Q&A）
- **发布日期**：2026-12-22
- **收录日期**：2026-12-25
- **原文链接**：https://blog.google/innovation-and-ai/models-and-research/google-deepmind/gemini-post-training-qa-melvin-johnson/
- **配图**：![Melvin Johnson 与 Gemini Neon、Helium 模型卡](images/google-gemini-post-training-melvin-johnson.webp)
- **图片来源**：Google 官方博客原文头图

## 核心结论

Google DeepMind 后训练 VP Melvin Johnson 在 12 月 22 日的官方 Q&A 中复盘 Gemini 的追赶：一年前 Gemini 3 很强，但 agentic coding 起飞时 Google「有真实差距」；团队没有追逐外部噪音，而是从零重建三样东西——coding 与 agentic 数据、后训练配方、评估管线——同时用小模型（Flash 3.5 到 3.8）快速迭代、与史上最大规模预训练并行，再把经验迁移到新基座，于是 10 月起 Argon、Carbon、Hydrogen、Neon 连发，上周又发了网络安全模型 Titanium 与高吞吐模型 Helium。这篇的价值不在新模型参数，而在它把「行为即工程学科」的指标体系与安全训练纪律讲得相当具体。

## 行为工程：under-service 与 overreach 的平衡

Johnson 把 Neon「用起来感觉不同」归因于把模型行为当工程学科测：按 intent、execution、interaction、delivery 四个维度评估 agent，核心平衡两类失败——过早放弃（under-service，服务不足）与越界多做（overreach）。其公布的安全报告称 Neon 相对 Carbon 把 under-service 降了 43%、overreach 降了 13%。Helium 的定位是 intelligence per token 与 agent 纪律：默认思考设置下达到 Hydrogen 的最高智能分、输出 token 少 40% 以上；内部 live coding 测试中 medium thinking 估计成本低 20–30%，开发者取消/回滚其编辑的频率低 40%；用法上与大模型分工，Neon 规划协调、Helium 并行做研究、查文件与范围明确的实现。产品侧 Helium 已是 Gemini app 新 agent 的默认模型。

## 10 万工程师在关键路径上

反馈回路是这篇最有信息量的部分：逾 10 万 Google 工程师转到 agent-first 工作流，模型被放进自家关键路径，每天盲测、「今天坏掉的成为明天的训练任务」。Johnson 本人 11 年里 10 年用同一个内部 IDE，强调这个门槛很高。把内部真实使用当训练信号源并不新鲜，但 10 万量级加每日盲测的组合，解释了为什么后训练迭代能跟上发布节奏；同时这也意味着 Google 的行为指标（取消/回滚率等）来自自家工程语境，向外部场景迁移时要打折看。

## 安全纪律：不惩罚 CoT、不对着监控优化

安全部分给出两条可迁移的纪律。其一，训练中教 agent 尊重边界、不抄近道、标记无法核实之处、承认卡住，并用评估量化：Neon 在 agentic 安全套件上失准动作率 0.09%、agent 诚实评估通过率 99.2%（coding 任务抄近道率 2.45%）；Helium 在多步 agent 运行中失准动作少于 1/1000，内部评估 coding 抄近道率 1.2%（Hydrogen 为 3.2%）。其二，运行时分层防御（沙箱、权限边界、实时拦截隐藏提示注入）加自动化失准监控观察动作与逐步推理，但严格规定：不对模型在思维链里写的内容施加惩罚、不对着监控优化，以免把推理训练得不可监控——与本周 METR 报告中「CoT 系统性显得更无害」的担忧正好对照。RSI 问题上 Johnson 的口径是：研究者在完整人类监督下用 Gemini agent，人出想法定实验，agent 执行与分析，并以 Frontier Safety Framework 盯 ML R&D 能力跃升与失控风险。

## 事实 vs 传闻/待验证

- **发生了什么**：Google 2026-12-22 发布后训练负责人 Q&A，复盘重建 coding/agentic 数据、后训练配方与评估管线，以及 Neon/Helium 的行为与安全指标、10 万工程师 agent-first 反馈回路。
- **为什么值得追踪**：under-service/overreach 二分、取消回滚率、intelligence per token 等指标，是把 agent「好用」工程化的具体样本；不惩罚 CoT 的纪律与 Anthropic、METR 同期披露形成可对照的行业分歧点。
- **事实 vs 传闻/待验证**：全部数字为 Google 自报、内部评估与内部 live 测试，无独立复现；Q&A 是官方叙事，未披露数据构成、配方细节与评估套件构成；订阅翻倍、用量新高等为公司口径；Titanium/Helium 的外部可用范围与价格需以产品页为准。
- **后续值得更新的证据**：Neon/Helium 的独立第三方评估与真实用户取消回滚数据；行为指标体系是否公开成可复现的评估；不惩罚 CoT 纪律在更强模型上的监控有效性验证。
