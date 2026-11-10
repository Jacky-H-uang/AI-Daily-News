# Google Cloud 开源 MaxText 长上下文训练：四种上下文并行策略，400 万 token 仍有 70% MFU

- **分类**：博客 / 训练系统
- **作者**：Michael Tran（Google Cloud 软件工程实习生）
- **发布日期**：2026-11-09
- **收录日期**：2026-11-10
- **原文链接**：https://developers.googleblog.com/announcing-long-context-training-on-tpus-with-maxtext-context-parallelism/
- **配图**：![MaxText 长上下文训练](images/google-maxtext-long-context-tpu.webp)

## 核心结论

Google Cloud 11 月 9 日宣布开源 JAX 训练框架 MaxText v0.2.4 支持长上下文训练，详解四种上下文并行策略在注意力计算、显存与通信上的取舍，并给出选型指南。基准显示 Llama 3.1 8B 在 TPU 5p 上 400 万 token 内达到 70% MFU（模型算力利用率），上下文可延至 1400 万 token；TPU 7（Ironwood）上 600 万 token 以下保持约 50% MFU。三年间上下文窗口已从 12.8 万–20 万 token 长到 100 万–200 万，面向 1000 万 token 训练的模型正在到来——这篇博客讲的是"训练"而非"推理"长度的瓶颈与解法，值得做大模型训练的人精读。

## 瓶颈在哪：注意力算力、显存与通信的三重挤压

长上下文训练的瓶颈不在模型结构，而在系统。注意力 FLOPs 随序列长度平方增长，长上下文下注意力主导整个训练步；激活值（每个 token 的 key、value 总量）随序列增长，朴素的 all-gather 会把 KV 在每块芯片上复制一份，撑爆 HBM、触发 OOM；显存约束又逼出额外的通信与重计算，拖低 MFU。解法是上下文并行（CP）：把长序列切分到多块芯片上，让 KV 以"流"的方式经过芯片，而不是在任何地方完整物化。MaxText 在 Cloud TPU 上支持四种 CP 策略，全部跑在 Tokamax Splash Attention 内核上，并结合负载均衡与序列打包。

## 四种策略的取舍：没有银弹，只有约束条件

- **All-gather**：每块芯片保留自己的一段序列，每层从所有芯片收集 KV。最简单；但因果掩码导致后段 token 要 attend 更长的前缀，需要负载均衡；KV 随整个序列增长，最先撑爆显存。KV 能装下时通常最快或接近最快。
- **A2A（DeepSpeed Ulysses）**：利用注意力在 head 维度独立、在 token 维度不独立的性质，用一次 all-to-all 把分片从 token 轴转到 head 轴：每块芯片拿到少数 head 的完整序列。KV 随 CP 度数缩小，但切分上限是 head 数（GQA 下是 KV head 数，Llama 3 8B 只有 8 个），且 all-to-all 无法与计算重叠——所有芯片必须等数据到齐才能开始算。
- **P2P（Ring Attention）**：不离 token 轴，KV 块沿芯片环逐跳传递，每块芯片只持有自己的一段与一个"来访"块，边算边传、通信与计算重叠。没有 head 数上限，但分块会降低局部 kernel 效率，且需要显式负载均衡。非常长上下文训练的主力。
- **A2A + P2P（USP，统一序列并行）**：两者各取所长，在芯片网格的两个轴上组合：一个轴做 all-to-all（不超过 KV head 数），另一个轴做 ring，CP 度数变成两者乘积。环步携带的块更大、环更短，隐藏传输的计算更多、累积延迟更少。KV head 允许 A2A 因子 ≥2 时推荐用混合；MLA 模型（如 DeepSeek）或 head 数不可分时仍用纯 P2P。

## 数字与选型指南：P2P 是主力，offload 优先于重算

在固定 64 芯片 TPU 5p 切片上用 Llama 3.1 8B 测试，P2P 在 6.4 万到 1400 万 token 的几乎所有长度上都优于 All-gather，通信基本被环形传输隐藏；TPU 7 上 1400 万 token 训练达 48.7% MFU，高于 TPU 5p 的 37.1%。博客给出的选型规则很实用：KV 能装进 HBM 就用 All-gather（开负载均衡）；芯片数在 KV head 数以内用 A2A；KV 装不下就用 ring 家族，优先 USP。显存不够时先 offload 再重算：MaxText 可把保存的激活、优化器状态与参数逐张量移到 host 内存，长上下文下这些传输藏在计算背后、基本免费，MFU 在 offload 各步保持平稳。功能已随 MaxText v0.2.4 发布，示例 recipe 覆盖 TPU 7 与 TPU 5p。

## 值得记住的点

- 长上下文的训练瓶颈是系统问题（注意力算力、KV 显存、通信重叠），不是模型结构问题；上下文并行的本质是"让 KV 流过芯片，而非在某处完整物化"。
- 四种策略的取舍维度只有三个：每块芯片持有多少 KV、每层搬运多少数据（以及能否与计算重叠）、能切多少分片（head 数上限）。
- 工程经验比数字更值得抄：KV 装得下用 All-gather、装不下用 ring、能混用就用 USP；显存不够先 offload、最后才重算。
