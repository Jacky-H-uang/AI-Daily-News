# OpenBMB 开源 MiniCPM-o 5.5：35B 全双工全模态智能体权重 Apache 2.0 放出

- **分类**：新闻 / 开源模型与全模态交互
- **机构**：OpenBMB（清华 THUNLP / 面壁智能 ModelBest）
- **发布日期**：2026-12-29
- **收录日期**：2026-12-30
- **原文链接**：https://github.com/OpenBMB/MiniCPM-o
- **报道链接**：https://gpujournal.ai/story/openbmb-minicpm-o-5-5-open-weights-dec-29
- **配图**：![MiniCPM-o 5.5 发布主视觉](images/openbmb-minicpm-o-5-5-open-source.webp)
- **图片来源**：OpenBMB 官方发布图（经 GPUJournal 转载）

## 核心结论

OpenBMB 于 12 月 29 日开源 MiniCPM-o 5.5 的博客、模型权重与部署指南。这一模型 12 月 23 日先以托管 API 形式发布，被称为首个原生全双工全模态智能体模型——能一边持续聆听音频、观看视频，一边说话、推理并调用工具。开源版本采用 35B-A3B MoE 架构（总参数 35B、每 token 激活约 3B），代码与权重均为 Apache 2.0 许可，含商用在内无额外授权门槛。

## 从 API-only 到可下载，只隔六天

放出的资源包括 BF16 权重（16 个 safetensors 分片、约 71.9GB，Hugging Face 与 ModelScope 双渠道）、GPTQ 与 AWQ 量化版（各约 24.14GB）、GGUF 版以及可选的 DSpark 投机解码草稿模型，并附 Transformers、vLLM、SGLang-Omni、llama.cpp-omni 等部署指南；华为昇腾、Intel、沐曦、后摩智能等芯片平台首日适配。量化版在单张 48GB 显卡上即可运行，让「全双工音视频智能体」从托管 API 的专属形态变成可自托管的工程选项。

## OmniAgent-Flow：把工具调用编进同一条时间线

技术上，MiniCPM-o 5.5 以 OmniAgent-Flow 机制用时分复用（TDM）把实时视频、音频、语音、推理与工具调用交织在同一条时间线上：工具运行期间模型继续观看与对话，用户插话或意图变化时立即适应；同时支持 DuFlex 自定义全双工交互、前台实时交互与后台长程智能体并行执行。端侧方面，官方称 Lookahead Expert Scheduling 2.0 将内存占用从 42.4GiB 降至 7.58GiB（降幅 82%）、P95 决策延迟从 2.28 秒降至 0.88 秒，可在 M4 iPad 上本地实时运行。

## 事实 vs 传闻/待验证

- **发生了什么**：OpenBMB 12 月 29 日以 Apache 2.0 开源 MiniCPM-o 5.5 权重与代码，35B-A3B MoE，含 BF16 与多种量化版本及完整部署指南。
- **为什么值得追踪**：全双工全模态模型此前基本只存在于豆包、GPT-Live、Gemini Live 等托管 API 之后，这是该品类首次出现可下载、可商用、可自托管的开源权重，评测主张也因此变得可被任何人复核。
- **事实 vs 传闻/待验证**：权重、许可与架构参数可由仓库直接核验；Omni-StreamingEval 76.6、FDB v1.5 86.4、FDB v3 60.0 等「100B 以下全模态 SOTA」成绩与端侧延迟数字均为官方自述，尚无独立复现。
- **后续值得更新的证据**：第三方在可下载权重上复跑全双工基准的结果；社区量化与端侧部署的实际体验报告；与闭源实时模型在同等条件下的对照评测。
