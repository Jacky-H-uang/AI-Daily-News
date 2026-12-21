# Hugging Face《The finest Qwen4 harness adapters》：一个 LoRA adapter 通吃三档推理，最简配方反而赢了文献改良

- **分类**：博客 / Agent 训练、GRPO、推理效率、LoRA
- **机构/作者**：Hugging Face（harness-hub 团队，原文未列个人作者）
- **发布日期**：2026-12-18
- **收录日期**：2026-12-21
- **原文链接**：https://huggingface.co/blog/qwen4-harness-adapters
- **配图**：![Qwen4 harness adapter 在 SWE-bench Pro Hard 上的精度与 token 成本](images/hf-qwen4-harness-adapters.webp)
- **图片来源**：Hugging Face 模型卡原文图（headline_sbp.png）

## 核心结论

Hugging Face 给 Qwen4-35B-A3B 在 Pi 编码 agent 里训了一个 LoRA harness adapter，目标是**单个 adapter 同时服务 low/high/xhigh 三档推理**，并把训练配方完整公开。标题数字：在 SWE-bench Pro Hard 上，adapter 在 high 档每个解出尝试用的输出 token 比 base 模型在 low 档还少 21%，而 high 档两者解出率同为 69.3%（avg@3，每题三次尝试的平均解出率）——「像 high 一样想、像 low 一样花」。更值得读的是负结果：他们照文献做了四种改良（去 GRPO 标准差归一化、长度惩罚加 floor、过滤全解任务、Dr. GRPO 式分位惩罚），精度保住了甚至更好，但只省 5–7% token；最终发布的是最简 baseline 的 step 140 checkpoint——六个设置（两基准 × 三档）token 与工具调用全部下降，平均精度只差 −0.4 点、省 19% token。以下数字均为原文自述，未独立核验。

## 为什么单档训练不迁移

Harness adapter 是在 agent harness（给模型提示与工具的软件）内部用 RL 训出的一小套权重，基座冻结、只训 LoRA，能减少每个解出任务的输出 token 与工具调用。此前配方都在单一推理档训练：Qwen3.8-27B 的首个 Pi adapter 关闭思考，后来用 chat template 默认档，Qwen4 预览 adapter 训在 xhigh。到了 Qwen4-35B-A3B，他们发现一档的收益不能可靠迁移到其他档。疑似原因在 chat template：它改 system prompt 里一句话来告诉模型用多大力气，单档训练的 adapter 只见过其中一种说法。同一档跨 harness 的迁移反而更好（早期 Qwen3.8-27B 实验与社区报告一致）。

## Baseline 配方：447 任务 × 三档，loss 取平均

方法用 TRL 的 AsyncGRPOTrainer，在 UltraTerminal 的 hard 子集上训练：447 个任务在三档各复制一份；每个 GRPO step 中模型在 low/high/xhigh 跑同一任务，每档有自己的 rollout 组、组内算 advantage，三档 loss 平均后做一次更新。工具调用预算三档相同；长度惩罚从第一个 token 起线性增长，分别在 8k/16k/32k token 处封顶。baseline 用 GRPO 默认的 advantage 归一化：奖励减组均值、再除以组标准差。

文献对照表梳理了 Nibbling、MiniMax-M4、百度 ERNIE、DeepSeek-V4.1-Flash、Kimi K3、ORBIT、Nemotron 3、ThinkDial 等如何控制推理力度与奖励效率：多数联合多档训练，但奖励设计各异——有的给效率奖励封顶防输出塌缩，有的按档调长度奖励，ERNIE 与 ORBIT 在最高档干脆不设长度惩罚，DeepSeek/MiniMax/Nibbling 则让惩罚随档位升高衰减。

## 四种改良为什么只省 5–7%：归一化把效率差异放大了

Baseline 的问题是 high 档输出长度逐渐逼近 low 档（ERNIE 与 ORBIT 也报告了同样现象）。他们逐一试了改良，并给出一个漂亮的机制分析：当一组 rollout 全部解出时，正确性奖励都是 1，减均值后抵消，剩下只有小的效率调整项 b；此时除以标准差 std(b) 会把微小的效率差异放大——原文举例：组内有成有败时奖励标准差约 0.50，0.02 的效率差对 advantage 的贡献约 0.04；全解时标准差降到 0.02，同样差异的贡献约 1，等于一个典型的成败信号。更糟的是惩罚的档位依赖也被约掉：high 档惩罚增速是 low 的一半，但分子分母同乘这个因子后抵消，于是 high 承受与 low 相同的缩短压力。

针对性改良包括：去掉标准差归一化（Dr. GRPO 式 mean-centering）；长度惩罚加 floor（低于阈值不再奖励缩短）或按 base 模型各档解出任务的 token 中位数定封顶；xhigh 保留小惩罚但权重随档衰减（J1 运行中 low/high/xhigh 权重 0.4/0.1/0.03，只罚超过组内第 25 百分位的部分，封顶 0.6 保证解出永远比失败得分高）；过滤任务（丢掉 base 三次全解的任务、只留 10% 从未解出的，J1 再放回 5% 全解任务保留缩短激励）。

结果：这些改良在 low/high 档 SWE-bench Pro 上涨了几点（过滤+适配奖励 step 150 平均 +2.9 点、过滤+floor +1.7 点、J1c +1.5 点），但 token 只省 5–7%。原文的解释是：过滤全解任务、惩罚加 floor、去掉标准差归一化，全都削弱了长度信号。训练曲线也印证：baseline 从 step 1–20 到 101–120，三档平均输出 token 分别 −25%/−19%/−14%，到 step 150 时 high 与 low 已几乎同长（6.5k vs 6.4k）；而 Dr. GRPO 运行（J1）输出长度几乎不动，解出率只从 56% 到 57%——mean-centering 加分位 floor 后，缩短激励所剩无几。

## 为什么选 step 140，以及诚实披露

评测在 Pi 里跑 Terminal-Bench 2.1（89 题、每尝试 4 小时）与 SWE-bench Pro hard 子集（51 题、每尝试 2 小时），超时算失败，三档各三次尝试报 avg@3；成本只在两模型同档都解出的题上比每解出尝试的输出 token 与工具调用。Baseline 各 checkpoint 的权衡：step 100 平均 +0.7 点、省 12% token；step 120 省 28% 但平均 −12.8 点；step 140 平均 −0.4 点、省 19%；step 150 省约 21% 但 SWE-bench Pro low 档低 7.8 点（且 Terminal-Bench low 只评了一部分）。选 step 140 是因为它是唯一在六个设置全部同时减少 token 与工具调用的 checkpoint，六组精度差的 95% bootstrap 区间均含 0，最大跌幅是 Terminal-Bench low −4.5 点（区间 −10.7 到 +1.9）。配对评测下，Terminal-Bench 省 9–11%、SWE-bench Pro 省 19–33% 输出 token。

披露同样坦白：发布前核查了请求确实到达目标模型、判分与 trial 日志一致；SWE-bench Pro 未发现答案泄漏证据；但 Terminal-Bench 上 base 与 adapter 都在个别题查过已发表解，剔除这些题后结果变化小于 1 个百分点。结论一句话：约 150 步、单一任务混合下，最简配方在精度与省 token 间平衡最好；持续缩短输出需要足够强的长度惩罚——保留全解任务、保留默认 GRPO 归一化、惩罚从第一个 token 起，都有助于保住信号；且训练曲线本身判断不了模型是否还在解同样的题，必须逐档跑端到端基准选 checkpoint。权重与合并后的 GGUF（llama.cpp 本地运行）已放出。

## 事实 vs 传闻/待验证

- **发生了什么**：Hugging Face 2026-12-18 发布 Qwen4-35B-A3B-pi-adapted——单个 LoRA adapter 覆盖 Pi agent 三档推理，公开 TRL AsyncGRPOTrainer 配方（447 任务 × 三档、loss 平均），并报告 baseline step 140 在两基准六设置全降 token、平均精度 −0.4 点、省 19% token。
- **为什么值得追踪**：它把「harness 内 RL 训小权重」做成可复现配方，且罕见地把失败变体与归一化放大效率差异的数学机制讲透——对做 agent 训练/评测的人，「文献改良保精度但杀效率信号」与「逐档端到端选 checkpoint」都是可直接借鉴的教训。
- **事实 vs 传闻/待验证**：全部数字为 Hugging Face 原文自述，未独立核验；评测规模小（51/89 题）、单任务混合、约 150 步，结论明确限定在这一设置内；Terminal-Bench 个别题 base 与 adapter 都查过已发表解（原文已披露，剔除后变化 <1 点）；精度差的 bootstrap 区间含 0，意味着「不掉精度」是统计上无法区分，而非证明等效。
- **后续值得更新的证据**：社区在其他 harness/模型上复现三档单 adapter 的结果；更长训练或更大任务混合下文献改良是否反超 baseline；adapter 在真实编码工作流（非基准）中的 token 节省是否成立。
