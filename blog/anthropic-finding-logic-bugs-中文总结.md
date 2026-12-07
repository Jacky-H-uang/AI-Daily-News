# Anthropic：没有通用 bug 预言机，如何发现逻辑 bug

- **分类**：博客 / AI 安全、代码安全
- **机构**：Anthropic Frontier Red Team（美国）
- **发布日期**：2026-12-02
- **收录日期**：2026-12-07
- **原文链接**：https://www.anthropic.com/research/finding-logic-bugs
- **配图**：![Anthropic 逻辑 bug 发现方法示意图](images/anthropic-finding-logic-bugs.webp)
- **图片来源**：示意图

## 核心结论

Anthropic Frontier Red Team 2026 年 12 月 2 日发表研究博客《Finding logic bugs without general-purpose bug oracles》，回答一个长期难题：逻辑 bug 不像内存安全 bug 那样会崩溃或非法访问内存，没有通用检测工具，传统上只能靠人工代码审查，而这无法扩展到大型代码库。研究用 SQLite、zstd、brotli、image-png 中的 21 个历史逻辑 bug 做基准，对比四种 LLM 方法，结论是“简单取胜”：直接把 Claude Code 指向代码库做 agentic 代码审查，在无提示的盲测中找回 11/21 个 bug，而 LLM 写断言辅助 fuzzing 与 LLM 驱动符号执行在同样设置下找回 0 个——复杂管线反而把模型框死在固定通道里。实验还发现了真实 0-day：Caliptra 固件、macOS、Linux eBPF 验证器、Rust 编译器中的新 bug，另有 127 个待报告给维护者。

## 四种方法对比：为什么简单取胜

研究设计了一个 21 个历史逻辑 bug 的基准（SQLite 9 个、zstd 3 个、brotli 1 个、image-png 8 个，2016–2026 年间披露），只给模型未修复的源码，要求提交能触发 bug 的输入作为概念验证，分盲测（不给任何 bug 提示）与知情（告知违反的不变量）两种设置，对比四种方法：LLM 写断言辅助 fuzzing、LLM 驱动符号执行、agentic 代码审查、非形式化正确性证明。盲测结果最能说明问题：agentic 代码审查找回 11/21，非形式化证明表现相近；fuzzing 与符号执行均为 0。即使在知情设置下，符号执行找回 13/21、fuzzing 变体找回 15/21，仍落后于 agentic 审查——而且研究指出，这些找回大多是 LLM 在写 harness 做源码审查时直接发现 bug 再“逼” fuzzer 去触发的，fuzzing 与符号执行本身没有贡献超出 LLM 源码审查的东西。原因在于：复杂管线要求模型把发现塞进预设通道，而 agentic 审查允许模型像人类研究员一样自由推理、自主选择工具。

## 模型越新，逻辑 bug 发现能力越强

第二组实验按模型代际对比 agentic 代码审查的盲测表现：Claude Sonnet 4.5 找回 1 个、Opus 4.5 找回 5 个、较新的 Opus 找回 9–13 个、Claude Mythos 找回 11–15 个。即使排除模型可能从训练数据中“记住”的 bug（9 个没有任何模型记得的 bug 中，4.5 代模型找回 0–1 个，Opus 5 及更新模型找回 2–5 个），趋势依然成立。在基准之外的 0-day 发现上，代际差距更大：Claude 4.5 代模型共发现 17–18 个 bug，Claude Mythos Preview 发现 118 个（其中 95 个逻辑 bug），Claude Mythos 5.2 发现 241 个（其中 216 个逻辑 bug）。研究同时做了记忆性核查：直接问模型是否记得某 bug，Opus 5 及更新模型能记得 2016–2024 年间公开的 10 个 bug 中的 8–10 个，但“记得”既非找回的必要条件也非充分条件——Opus 4.5 在不记得任何 bug 的情况下仍找回了 10 个旧 bug 中的 4 个。对防御者的实操建议是：先用最简单的 agentic 审查方法扫自己的代码库，再考虑投入专用工具。

## 事实 vs 传闻/待验证

- **发生了什么**：2026 年 12 月 2 日，Anthropic Frontier Red Team 发表研究博客：以 21 个历史逻辑 bug 为基准对比四种 LLM 方法，agentic 代码审查盲测找回 11/21，fuzzing 与符号执行为 0；实验发现 Caliptra、macOS、Linux eBPF、Rust 编译器中的真实 0-day，另有 127 个 bug 待报告；Claude Mythos 5.2 共发现 241 个 bug，其中 216 个逻辑 bug。
- **为什么值得追踪**：这是关于“LLM 如何用于代码安全”的扎实方法论研究，结论反直觉（简单方法胜过复杂管线）且可直接复用；代际能力曲线说明逻辑 bug 的自动化发现正在快速接近实用；对所有维护大型代码库的团队都有直接操作价值。
- **事实 vs 传闻/待验证**：基准构成、四种方法、盲测与知情设置的数字、0-day 发现与 127 个待报告 bug 均出自 Anthropic 研究博客原文，可核实。基准只有 21 个 bug，样本量有限；评分假设“能提交触发输入即正确推理出被违反的不变量”，研究承认该假设未被显式验证；127 个待报告 bug 尚未经维护者确认。
- **后续值得更新的证据**：127 个待报告 bug 的维护者反馈与 CVE 情况；Caliptra、macOS、eBPF、Rust 编译器 0-day 的修复进展；第三方用同样基准复现的结果；agentic 审查在工业界代码库中的落地案例。
