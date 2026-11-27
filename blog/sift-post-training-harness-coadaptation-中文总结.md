# 后训练与 Harness 协同进化，而非基座缩放，驱动 11 月的能力跃升

- **分类**：博客 / 后训练、Agent 工程
- **机构**：The AI Weekly（sift.day）
- **发布日期**：2026-11-23
- **收录日期**：2026-11-27
- **原文链接**：https://sift.day/read/ai/2026-11-23/post-training-and-harness-co-adaptation-not-base-scaling-drive-novembers
- **配图**：![后训练与 Harness 协同进化示意图](images/sift-post-training-harness-coadaptation.webp)
- **图片来源**：示意图

## 核心结论

2026 年 11 月 23 日，The AI Weekly（sift.day）发表长文，论点是：11 月的能力跃升不是基座缩放驱动的，而是后训练与 harness 协同进化的结果——文章发表稍早于 48 小时窗口，特此注明日期。最反常的证据来自 DeepSeek V4-Flash：生产版与预览版架构完全相同（284B MoE、13B 激活参数、1M 上下文），只改后训练，DeepSWE 就从 7.3 跃升至 54.4，轻量模型在 9 项 Agent 基准上击败自家 V4-Pro 预览版。智谱 GLM-5.3 同样只改后训练，Terminal-Bench 3.0 从 4.6 升至 28.3。文章的判断是：如果 checkpoint 没动、能力动了，checkpoint 从来就不是杠杆。真正的护城河正在转移：RL 基础设施、harness 工程与私有任务分布——这些都不会随权重文件一起发布。

## 最干净的对照实验：纯 RL 的 DaisyRose-27B

RadixArk 的 DaisyRose-27B 是文章眼中最干净的对照实验：以 Qwen3.8-27B 为基座，只做纯 RL——无 SFT、无蒸馏，18 天、144 张 H200、约 1,200 个针对基座失败点精选的任务，Terminal-Bench 4.1 pass@1 从 5.6 翻倍至 12.0，7 项已公布基准全部提升。团队在峰值 1,566 并发下跑了约 94.4 万个沙箱生成 rollout。收益的形状很说明问题：终端与软件工程任务提升最大，HLE 只动了 0.4 分——环境要什么，你就得到什么。与之呼应的是 Hugging Face 的 harness 适配器：冻结 Qwen3.8-27B 权重，只在特定 Agent harness 内用 RL 训练一个 LoRA 适配器，Terminal-Bench 2.1 就从 39% 升至 55%，token 用量还从 2.9K 降到 1.5K。模型没有在一般意义上变聪明，它只是在那个 harness 里更会做自己了。

## 榜单分数说的是“模型 + harness”这一对组合

文章最尖锐的推论针对基准本身：DeepSeek 公布的分数是在 DeepSeek 自己的 harness 里、以未发布的极简模式跑出来的；同一模型换一个 harness，分数移动的幅度可能超过两代模型之间的差距。榜单数字描述的是“模型 + harness”这一对组合，而非模型本身。SPADE 把这个论点推到结论：能力的约束现在是训练环境本身，而非数据或参数。固定环境池有个致命属性——智能体一旦解完里面的所有题，学习就停止了。SPADE 让同一模型既当环境设计师又当推理智能体，生成可执行的 Python 环境并按基于提示的遗憾值打分，让课程始终贴着学习者的前沿走：冻结设计师，性能反而跌破基座模型；换 GPT-5.5 做固定设计师，只能恢复约 35% 的收益。环境必须与学习者共同进化。

## 事实 vs 传闻/待验证

- **发生了什么**：2026 年 11 月 23 日，sift.day 发表长文，整合 DeepSeek V4-Flash、智谱 GLM-5.3、RadixArk DaisyRose-27B、Thinking Machines Inkling 2 Mini、Hugging Face harness 适配器与 SPADE 的案例，论证 11 月的能力跃升由后训练与 harness 协同进化驱动。
- **为什么值得追踪**：把 11 月多家实验室的零散发布整合成一条清晰论点，论据密集；对“榜单分数说的是模型 + harness”这一判断，直接关系到如何读所有模型发布。
- **事实 vs 传闻/待验证**：文中引用的各家分数（DeepSWE 7.3→54.4、Terminal-Bench 4.6→28.3、DaisyRose 5.6→12.0、harness 适配器 39%→55%）均来自各实验室的公开材料或文章自身的整理，原文已通读核对；“护城河转移”是作者的论点与判断，而非实测结论。
- **后续值得更新的证据**：各实验室是否公开自己的 harness 与后训练配方；独立评测中同一模型跨 harness 的分数波动实测；SPADE 这类环境共同进化方法在更大规模上的验证。
