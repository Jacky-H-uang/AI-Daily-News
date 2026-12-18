# Mistral 发布 Mistral 5 Nano 与 Flash（NemoChonks）：与 NVIDIA 联合预训练，95B 的 Nano 单卡可跑

- **分类**：新闻 / 开放权重模型、欧洲 AI、NVIDIA 合作
- **机构**：Mistral AI（与 NVIDIA / Nemotron Coalition）
- **发布日期**：2026-12-17
- **收录日期**：2026-12-18
- **原文链接**：https://mistral.ai/news/mistral-5/
- **配图**：![Mistral 官方内部评测图：模型在 200 个留出合并 PR 任务上的解决率从 Devstral 2 的 6% 升至 Mistral 5 Flash 的 77%](images/mistral-5-nano-flash.webp)
- **图片来源**：Mistral 官方发布页内部评测图

## 核心结论

Mistral 12 月 17 日预览发布 Mistral 5 家族，昵称 NemoChonks：Nano 为 95B 总参数、7B 激活参数，可在单张 NVIDIA Hopper GPU 上运行；Flash 为 422B 总参数、24B 激活参数。两款模型由 Mistral 与 NVIDIA 在 DSX AI Factory 平台上作为 Nemotron Coalition 的一部分联合预训练，再由 Mistral 后训练，权重已上架 Hugging Face，采用 Mistral Ecosystem Open-Weight 5 许可证（修改版 MIT，模型托管商与大公司需另行条款）。预览 API 定价：Flash 每百万 token 输入 0.21 美元、缓存输入 0.025 美元、输出 0.60 美元；Nano 分别为 0.105、0.0125 与 0.30 美元。公司称 Flash 在 Artificial Analysis Intelligence Index v5.0.2 上得 40.4 分，以显著更小的体量追平 DeepSeek、GLM、Qwen 的最新模型——这是公司自报口径，尚无独立复跑。

## 「磅对磅」叙事：小激活参数换可自托管的前沿智能

Mistral 这次卖的不是绝对榜首，而是效率曲线：当前通用智能领先者多在万亿参数以上，而 Nano 只有约十分之一体量、单卡可跑，瞄准的是要把模型放进自有数据中心或 VPC、连接敏感 IP 的企业与主权 AI 场景。公司称两款模型在 Artificial Analysis 开放权重榜上占了前五中的两席；内部 200 个留出合并 PR 任务上，解决率从一年前 Devstral 2 的 6%、10 月 Mistral Large 4 的 60%，升到 Flash 的 77%，Nano 以不到 Large 4 的体量反超 Large 4 且快 15 倍以上。Surge AI 的第三方智能体编码评测中，Flash 对 Kimi K3.1、DeepSeek-Flash-4.1-1214 的胜率分别为 68% 与 64%（公司转述）。科学工程一侧，公司称 Flash 在物理基准 CritPt 上为最强开放模型、在 NVIDIA 芯片设计基准 CVDP 与自研 CAD-QA 上也领先开放同行——同样为自报。

## 网络防御是第二条主线，也是开放权重的政治论点

发布文用了整整一节讲「更安全的前沿」：最强的网络防御模型目前多只能通过美国厂商的托管 API 使用，对方可以改价、限流或停服；Mistral 主张防御方应能在自有基础设施上跑前沿级防御、且「拿不走」。Nano 在 Artificial Analysis Cyber Index 的防御任务上与一个 28 倍体量的模型并列开放模型最高分（公司自报），同时对恶意网络请求拒绝率居开放前沿之首；合法的红队与渗透测试则走需 KYC 的 Cyber Program 向 vetted 伙伴开放。这与同日 Google 把 Gemini Titanium 锁进审核层级（见本期另一条）形成对照：一条路线是「能力太强、只给审过的人」，另一条是「能力下放、靠拒绝训练与 KYC 分流」。

## 事实 vs 传闻/待验证

- **发生了什么**：2026 年 12 月 17 日，Mistral 预览发布 Mistral 5 Nano（95B/7B 激活）与 Flash（422B/24B 激活），与 NVIDIA 联合预训练、Mistral 后训练，权重开放下载，预览 API 与 Mistral Vibe 同步上线。
- **为什么值得追踪**：这是欧洲与美国开放权重阵营借 NVIDIA 算力与预训练联盟正面追赶中国开放前沿的一次标志性动作；单卡可跑的 Nano 若能力属实，会直接改变主权部署与网络防御的成本结构。
- **事实 vs 传闻/待验证**：发布、参数量、定价与许可证为官方事实；「追平 DeepSeek/GLM/Qwen」「磅对磅最强开放模型」、AA 指数 40.4、内部 PR 评测 77% 等均为公司自报或公司转述的第三方评测，预览版尚无独立复现。
- **后续值得更新的证据**：Artificial Analysis 等第三方榜单的独立收录与复跑；正式版（非预览）的能力与许可证变化；企业与政府主权部署的实际采用案例；Cyber Program 的审核口径与滥用事件。
