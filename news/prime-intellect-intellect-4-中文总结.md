# Prime Intellect 发布 INTELLECT-4：284B 开放权重递归智能体模型，连训练栈一起开源

- **分类**：新闻 / neo labs、开源模型、智能体后训练
- **机构**：Prime Intellect
- **发布日期**：2026-12-18
- **收录日期**：2026-12-21
- **原文链接**：https://www.primeintellect.ai/blog/intellect-4
- **配图**：![INTELLECT-4 官方发布封面图](images/prime-intellect-intellect-4.webp)
- **图片来源**：Prime Intellect 官方发布图（经 gpujournal.ai 报道转载）

## 核心结论

Prime Intellect 12 月 18 日发布 INTELLECT-4：284B 总参数、13B 激活的 MoE 模型，1M token 上下文，MIT 许可，原生按递归语言模型（RLM）训练，专为长时程智能体工作设计。它基于 DeepSeek-V4-Flash base，后训练全程自做——数据生成、SFT、异步 RL、评测都在自家 Model Factory 栈上完成；权重与 prime-rl、verifiers、Prime Agent 一并开源。官方表里 AutomationBench 74.5、APEX-Agents 64.3、Terminal-Bench 2.1 81.0、DeepSWE 58.0。这家 neo lab 的打法很清楚：不只发模型，把「模型 + 训练栈 + harness」整套交出来，主打可复现的开放智能体后训练。

## 为 Prime Agent 而训：写代码、调工具、自己压缩上下文

INTELLECT-4 与 Prime Agent harness 协同设计：模型在持久化 kernel 里写 Python、从代码里调工具、把子任务交给子智能体，并自己压缩上下文以越过上下文窗口继续干活——「递归」指的正是这种把长任务拆开、自我管理的运行方式。训练规模给了具体数字：RL 跑了 1,130 步、9.5 天、456 张 B200，超过 500 万次 rollout、峰值 2 万多个同时在飞，单个 rollout 最长可达 48 小时，每个 rollout 在独立的 Prime Sandboxes microVM 里运行、峰值超过 6 万个。一次运行同时训了三种 reasoning effort：DeepSWE 上 max 档从 38.0% 涨到 56.6%，low 档最终超过起点的 max 分数且少用 33% token。数据侧 Data Factory 用多智能体流水线出题、解题、审题并用参考模型校准难度，产出 520 万条 SFT 序列和约 21,400 个 RL 任务，覆盖软件工程、终端操作、企业知识工作与科学。

## 分数要连 harness 一起读

官方对比表把 INTELLECT-4 与 GLM-5.3 Flash、DeepSeek-V4-Flash-0731、Inkling 2 Small/Mini、Beam 1.0 放在一起，知识工作与长时程任务上它多项领先（AutomationBench 74.5、APEX-Agents 64.3、PI-OfficeQA v2 76.3、HLE-Diamond 纯文本 68.3），编程上则不是全胜：DeepSWE 58.0 低于 Inkling 2 Small 的 72.1 与 GLM-5.3 Flash 的 63.7，Terminal-Bench 2.1 81.0 也略低于 GLM 的 84.3。读表必须注意口径：INTELLECT-4 用自家 RLM harness 评测，对手模型跑在 Claude Code、Pi、DeepSeek Harness 等生产 harness 里，且每个基准取「作者已发表分数与 Prime Intellect 自测分数中较高者」——harness 不一致意味着分数差里混着编排层的贡献，这既是它「模型与 harness 协同设计」论点的证据，也是横向比较时最该打折的地方。官方还给了平均分与理论推理成本的 Pareto 图，主张它在同等分数下更便宜，成本模型为自家定义。

## 开放的真正筹码是可复现的后训练流水线

权重在 Hugging Face，技术报告公开完整配方，prime-rl（解耦推理、训练与编排）、verifiers、Prime Agent 全部开源，Model Factory 还提供训练 recipe，OpenRouter 上有付费与免费入口。对没有大厂算力的团队，这套东西的价值不在 284B 权重本身，而在「异步 RL 怎么跑 48 小时 rollout、任务数据怎么用多智能体流水线生产并校准」这些平时只出现在大厂博客里的工程细节，现在有了可跑的代码。Prime Intellect 以开放研究起家，INTELLECT-4 是它把「开放后训练」从口号做成产品的一步：模型是演示，栈才是商品。

## 事实 vs 传闻/待验证

- **发生了什么**：2026 年 12 月 18 日，Prime Intellect 发布 INTELLECT-4（284B MoE、13B 激活、1M 上下文、MIT 许可），基于 DeepSeek-V4-Flash base 全程自做后训练，权重与 prime-rl/verifiers/Prime Agent 一并开源。
- **为什么值得追踪**：neo lab 把模型、训练栈和 harness 整套开源，主打长时程递归智能体；如果外部团队能用这套栈复现同等水平的后训练，开放阵营与大厂在智能体能力上的差距会被压缩到算力与数据规模，而不是方法保密。
- **事实 vs 传闻/待验证**：参数、许可、开源范围、训练步数与硬件规模为官方事实且权重可下载核验；基准分数为公司自评，harness 口径不一致（自家 Prime Agent vs 对手生产 harness），对手分数取已发表与自测较高者；成本优势为自家理论模型，未经独立账单验证。
- **后续值得更新的证据**：第三方在统一 harness 下复跑 DeepSWE/AutomationBench；外部团队用 Model Factory recipe 复现后训练的结果；OpenRouter 免费版的实际延迟与长任务完成率；技术报告里 RL 任务分布与失败模式的披露程度。
