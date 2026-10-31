# Simon Willison 转述：把一台任天堂 NES 编译进 Qwen 权重里

- **分类**：博客 / 长文
- **机构/作者**：Simon Willison 转述 Drew Breunig 的 nesformer 项目
- **发布日期**：2026-10-30
- **收录日期**：2026-10-31
- **原文链接**：https://simonwillison.net/tags/qwen/
- **配图**：![nesformer](https://raw.githubusercontent.com/dbreunig/nesformer/main/examples/demo.gif)（图片来源：nesformer 项目 README，Super Mario Bros. 由模型权重运行的实录动图）

## 核心结论

Drew Breunig 把一台完整 NES 的 6502 CPU、2KB 工作内存与卡带程序 ROM 编译进了标准 Qwen3.5 模型的权重里——不是训练出来的，是编译器逐个算出来的权重。模型一次预测一个 token，就是在执行 CPU 的指令日志，于是《超级马里奥》可以在模型权重里“跑”起来（非常慢）。Willison 10 月 30 日晚转述了这个项目，它的关键句是：“模型的 Gated DeltaNet 状态就是机器的内存。”

## 机制：注意力状态当内存用

每个注意力头的 128×128 状态矩阵可被当作存储单元：门保持开启、键为 one-hot 时，一次更新恰好覆盖一行。nesformer 由 7 层 Gated DeltaNet 加 1 层全零注意力层（Hugging Face 缓存要求）组成，总参数 4.666 亿（bf16），但非零参数仅约 934 万，压缩后只有 3.3MB。检查点就是标准 `Qwen3_5ForCausalLM` 文件夹，无需自定义代码即可加载。

## 验证有多硬

README 的对照结果相当扎实：600 帧 Thwaite 测试 ROM 跑出 1,916,527 个 token、全部 300 帧与传统 6502 模拟器逐帧一致；420 帧完整游戏同样逐帧一致；nestest 一致性测试以预期 HALT 结束。独立复现者下载权重清点后确认非零参数数，并用 numpy 引擎跑 nestest 前 2000 个 token、零偏差。限制也很明确：仅支持 NROM 卡带（iNES mapper 0），即《马里奥》《大金刚》《Excitebike》这类不做 bank-switch 的游戏；速度上，numpy 引擎约每秒 200 个 token，离实时游戏还很远。

## 渊源与启示

nesformer 继承自 Divyansh Agrawal 的 qwenputer——后者先把 CHIP-8、再把 32 位 RISC-V CPU 编译进 Qwen3.5-4B，跑 C 与 MicroPython，并在一组算术基准上把基座模型从 55 分提到 97.5 分。Willison 转述时还提到，Breunig 在 Hacker News 评论里公开了自己用 Opus 5.5 生成该系统的提示词。这类项目的真正价值不在“用模型玩游戏”，而在证明：Transformer 的权重与状态可以被当作可编程的确定性计算 substrate，而不只是统计预测器——这为“模型即计算机”的研究打开了一个可验证的实验方向。

## 发生了什么、为什么值得追踪、事实与自述如何区分、后续看什么

- **发生了什么**：Breunig 发布 nesformer，把 NES CPU 编译进 Qwen3.5 权重并逐帧复现传统模拟器；Willison 于 10 月 30 日转述。
- **为什么值得追踪**：它把“权重可编程”从概念变成可下载、可复现的实验品，对理解模型内部计算机制、以及未来“编译进模型”的工具链都有启发。
- **事实 vs 作者观点/待验证**：参数规模、非零参数数、逐帧一致的对照结果有项目 README 与独立复现佐证，是事实；“这预示模型即计算机的未来”属于解读，速度与卡带支持范围仍是硬限制。
- **后续值得更新的证据**：更多卡带类型（bank-switching）的支持、速度优化（GPU 引擎）、以及该技术是否被用于除游戏外的确定性计算任务。
