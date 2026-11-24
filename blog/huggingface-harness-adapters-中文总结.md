# Hugging Face：给模型穿上“Harness 适配器”，Agent 在自己的 harness 里用 RL 微调

- **分类**：博客 / Agent 训练、RL
- **机构**：Hugging Face
- **发布日期**：2026-11-20
- **收录日期**：2026-11-24
- **原文链接**：https://huggingface.co/blog/harness-adapters-at-scale
- **配图**：![Harness 适配器任务流水线](images/huggingface-harness-adapters.webp)
- **图片来源**：Hugging Face 官方博客配图（任务流水线图）

## 核心结论

2026 年 11 月 20 日，Hugging Face 发布长文《Introducing harness adapters》，提出一个简单但有力的方法：模型是按通用性能调的，不是按你用的 Agent harness 和任务分布调的——所以直接把模型塞进 harness 是在浪费准确率与效率。办法是给模型训一个小的 RL（GRPO）LoRA“Harness 适配器”，训练就在真实的、未经修改的 harness 内部完成（pi 1.5.2、OpenCode 2.2.7、Hermes Agent v0.22.6）。效果很实在：Qwen3.8-27B 配 pi harness，Terminal-Bench 2.1 pass@1 从约 39% 升至约 55%，平均每任务 token 从 2.9K 降到 1.5K；最终评估表里 pi 的 SWE-bench Pro 最难 51 题从 40.0% 升至 64.0%。三个专用 LoRA 还能合并成一个 rank-96 的“超级适配器”，在三个 harness 下通用。全文附完整可复现的配方与全部产物开源。

## 训练不在仿真里，而在真实的 harness 里

这篇文章最重要的方法论选择是：不在 RL 框架里重写一遍 Agent 循环，而让 harness 原样运行，用 vLLM 代理记录 harness 实际产生的 token，再拿这些 token 训练。多数 RL 框架训练的是对 Agent 循环的重新实现（verl 的 AgentLoop、SkyRL-Gym、rLLM 等），模型学到的行为与部署时未必一致；这里 harness 就是部署时的 harness，训练信号就是部署时的信号。训练用 TRL 的 `AsyncGRPOTrainer`（不等所有 rollout 跑完就进入下一步优化），任务以 Harbor 格式打包，在 Hugging Face Jobs 上跑，OpenEnv 做验证。每个 harness 的适配器在 2 块 B200 上训练（一块跑 vLLM 服务、一块跑训练），学习率经小范围扫描定为 2e-5。

## 任务是怎么挑出来的：验证与难度两道筛

RL 训练需要能做的任务、能打分的验证器，以及验证器本身是对的证据。团队从三个来源拼任务集：SWE-smith（向真实 Python/Go 仓库注入 bug，717 个任务）、SWE-Gym/TaskTrove（真实 GitHub issue 与已合并修复，130 个）、Tasksmith（从已合并 PR 生成任务，24 个），共 871 个任务、35 个仓库。每个任务先过 `openenv validate` 的语义检查（参考解拿满分、不做事明显低分、金丝雀不得分、重放参考解得分一致），1127 个候选里 858 个通过；再过难度筛：基座模型 Qwen3.8-27B 每个任务试 4 次（部分 8 次），442 个已评分任务里 151 个次次通过、120 个次次失败，只有 171 个“有时通过”的任务进入 GRPO 训练集——因为 GRPO 是组内相对打分，全过或全不过的任务没有学习信号。短训对照证明了两道筛的价值：只用“合格”任务的 run 明显优于未验证或难度不合格的任务集。

## 三个适配器与一个超级适配器

最终评估（Terminal-Bench 2.1 全部 89 题、SWE-bench Pro 最难 51 题，单次尝试、temperature 0.8、thinking 关闭）：三个专用适配器在各自 harness 下、两个基准上全部超过基座模型。pi 的 SWE-bench Pro 最难 51 题从 40.0% 升至 64.0%（15 题新解出、仅 2 题丢失，p=0.002），Terminal-Bench 2.1 提升 16.3 个点；hermes 与 opencode 也有两位数提升。效率提升同样大：在基座与适配器都解出的任务上，工具调用数减少 56–72%（SWE-bench Pro）与 53–70%（Terminal-Bench 2.1）。三个 LoRA 沿 rank 维拼接成 rank-96 的超级适配器（权重 ½ 的效果最好——三个适配器的更新方向余弦相似度仅约 0.01–0.02，几乎正交，合并干扰很小）：thinking 关闭时六个 harness–基准组合的平均 pass@1 从 39.5% 升至 49.0%；thinking 开启时从 55.5% 升至 63.5%，六组赢五组、平一组。训练中还插了 safeagents 插件拦截可疑工具调用：130 万次工具调用里拦了 647 次，且被拦次数随训练持续下降。

## 模型到底学会了什么：一个诚实的开放问题

文章最难得的是没有回避反常现象。检查评估轨迹后团队发现：非 thinking 模式下，模型会在调用工具前先生成一小段文字（“……等等，让我想想”之类），而基座模型几乎是直接调工具——这看起来像一种“推理泄露”：模型在学会从非 thinking 版“逃”向 thinking 版。团队认为这不否定结果（相同 token 预算下适配器确实大幅超过基座非 thinking 版、并追平 thinking 版，且更省 token），但承认需要后续工作：在纯 thinking 模型上重跑整套流程、探索混合 thinking/非 thinking 训练。另一个诚实点是分布外测试：在 300 个 AutomationBench 业务自动化任务（用其自己的 Agent 循环、而非三个 harness）上，适配器基本与基座持平，hermes 适配器甚至落后 5.3 个点——harness 内 RL 的收益没有明显迁移到完全不同的任务分布上，但也没有把模型搞坏。

## 事实 vs 传闻/待验证

- **发生了什么**：2026 年 11 月 20 日 Hugging Face 发布《Introducing harness adapters》，给出在真实 harness 内用 RL 训练 LoRA 适配器的完整配方；Qwen3.8-27B 的三个专用适配器与一个 rank-96 超级适配器在 Terminal-Bench 2.1 与 SWE-bench Pro 上全面超过基座模型，同时大幅减少工具调用与 token；全部产物（适配器、GGUF、RL 任务、safeagents 插件）已开源。
- **为什么值得追踪**：这是“让模型适配你的 harness，而不是换 harness 迁就模型”的可复现路线——对任何在生产环境跑 Agent 的团队都有直接参考价值；方法论上“在真实 harness 内训练”正在成为 agentic RL 的共识方向（Agent Lightning、SkyRL 的 Harbor 集成也在往这个方向走）。
- **事实 vs 传闻/待验证**：全部数字与方法均来自 Hugging Face 官方博客原文（已通读全文）；评估为单次尝试、temperature 0.8，样本量有限（SWE-bench Pro 最难 51 题、Terminal-Bench 2.1 89 题），p 值已在文中给出；“推理泄露”的解释是团队自己的分析，未经独立验证。
- **后续值得更新的证据**：社区在其他模型（如 Qwen3.8 衍生模型 Swift-1.5，已有用户反馈效果很好）与 harness 上的复现结果；Hugging Face 在纯 thinking 模型上的后续研究；harness 适配器是否成为 Agent 部署的标准环节。
