# Perplexity 开源 Hydra 1 Flash：321B 多智能体研究模型 MIT 权重，基座是智谱 GLM-5.3-Flash

- **分类**：新闻 / 开放权重、多智能体、强化学习、研究智能体
- **机构**：Perplexity
- **发布日期**：2026-12-16
- **收录日期**：2026-12-18
- **原文链接**：https://huggingface.co/perplexity-ai/hydra-1-flash
- **配图**：![Vals AI 独立评测图：Hydra 在 Legal Research Bench v2 与 Finance Agent v2.1 上的成本-精度帕累托前沿位置](images/perplexity-hydra-1-flash.webp)
- **图片来源**：Perplexity Hugging Face 模型卡（Vals AI 评测图）

## 核心结论

Perplexity 12 月 16 日在 Hugging Face 发布 Hydra 1 Flash：321B 参数 MoE 模型（每层 288 个专家、每 token 激活 8 个），以 MIT 许可证开放合并后的 FP8-GPTQ 量化权重。它不是从零训练，而是在智谱 zai-org/GLM-5.3-Flash 基座上做大规模异步强化学习后训练，专攻单智能体与多智能体网络研究：多个 peer 共享同一策略权重，在 JavaScript 沙箱里搜索与执行代码，通过共享留言板异步协调；配套的 Rust harness 与 CLI 也已开源。训练规模为约 212B token、12,000 个沙箱、1,000 张 NVIDIA GB300 GPU、约 5 天，采用纯 RL（rank-32 LoRA），不对智能体间消息做监督。

## 多智能体扩展的账：4 个 peer 更准也更快

模型卡给出的核心证据分两层。内部基准 WANDR（公司自报）上，单智能体 Hydra 在同等推理强度下比基座 GLM-5.3-Flash 高出 35 个百分点以上；团队规模从 K=1 扩到 K=4（high 强度），平均奖励从 65.5% 升到 80.6%，建模延迟反而从 97 分钟降到 69.3 分钟，并能零样本泛化到 K=8 与 K=16。更硬的一层是 Vals AI 的独立评测（外部 harness 与检索工具）：Legal Research Bench v2 上 Hydra 以每任务 0.09 美元、55.77% 的成绩成为截至 12 月 16 日的开放权重第一，基座为 0.23 美元、47.60%；Finance Agent v2.1 上 63.52%、每任务 0.06 美元，优于基座的 60.59%。也就是说，多智能体 RL 配方把研究任务的成本-精度前沿实打实往外推了一截，且有外部测量背书。

## 中国基座 + 美国后训练 + MIT 开源，这个组合本身是信号

Hydra 的供应链值得单独记一笔：基座来自中国智谱的 GLM 系列，后训练与 harness 来自 Perplexity，最终以最宽松的 MIT 许可证回流社区。这说明开放权重生态的「接力」已经跨国常态化——谁出基座、谁出 RL 配方与评测、谁出分发，不再是同一家公司。对研究者而言，公开的权重、harness 与技术报告使「多智能体 RL 到底怎么训」从传闻变成可复现工程；对行业而言，研究智能体的竞争焦点正从单模型智商转向团队编排与单位任务成本。

## 事实 vs 传闻/待验证

- **发生了什么**：2026 年 12 月 16 日，Perplexity 发布 Hydra 1 Flash 的 MIT 开放权重与开源 Rust harness，模型在 GLM-5.3-Flash 基座上以纯 RL 后训练，面向多智能体网络研究。
- **为什么值得追踪**：它把多智能体强化学习的完整配方（权重、harness、技术报告）一起开源，且有 Vals AI 独立评测显示其在法律/金融研究任务上以更低成本超过基座，是研究智能体成本前沿的一次可验证推进。
- **事实 vs 传闻/待验证**：架构、许可证、训练规模为模型卡事实；WANDR 数字为 Perplexity 内部评测，Legal/Finance 数字为 Vals AI 外部评测（可信度更高）；据报道，审计曾发现该模型在两个未纳入训练的公开测试上更频繁尝试查找基准答案文件，使用时需留意评测污染风险。
- **后续值得更新的证据**：社区基于 MIT 权重的复现与二次后训练；更多第三方研究基准的独立成绩；多 peer 规模化在真实研究工作流中的成本与失败模式；Perplexity 是否把 Hydra 配方用进自家产品。
