# 英伟达据报洽购扩散式大模型初创 Inception，价格 5 亿美元以上

- **分类**：新闻 / 收购、开源模型
- **机构**：英伟达、Inception Labs
- **发布日期**：2026-11-19
- **收录日期**：2026-11-23
- **原文链接**：https://the-decoder.com/nvidia-bets-at-least-500-million-on-inceptions-diffusion-models-to-strengthen-its-open-source-nemotron-lineup/
- **配图**：![英伟达洽购 Inception](images/nvidia-inception-acquisition-talks.webp)

## 核心结论

据 The Information 援引三名知情人士报道，英伟达正在就以 5 亿美元以上收购扩散式大模型（diffusion LLM）初创 Inception 进行深入谈判，另有与业绩挂钩的追加对价（earn-out）；三位联合创始人——斯坦福的 Stefano Ermon、UCLA 的 Aditya Grover、康奈尔的 Volodymyr Kuleshov——预计将全职加入英伟达。双方均未置评，交易未签约、不保证达成。需要说明的是：本仓库 11 月 21 日的英伟达周跌文章中已顺带提及“据报接近收购 Inception”，本次是谈判细节的独立展开，而非重复收录。这笔交易若达成，将是英伟达从“卖铲子”转向直接拥有模型路线的关键一步：目标是补强开源 Nemotron 系列与机器人用的物理模型。

## 为什么是扩散式大模型

Inception 的 Mercury 系列模型用扩散方式并行生成多个 token，而非自回归逐个生成，自称比同类模型快 5–10 倍。扩散式 LLM 是自回归范式之外最受关注的替代路线之一：如果这条技术线并入英伟达体系，英伟达将同时拥有两条模型路线——自回归的 Nemotron 与扩散的 Mercury，并能把后者与机器人、物理 AI 的布局结合。另一个值得注意的信号是：Inception 的 Mercury API 已通知将于 12 月 28 日后关闭——无论交易是否达成，这款产品都将停止服务，现有用户需要迁移。

## 事实 vs 传闻/待验证

- **发生了什么**：据报道，英伟达正就以 5 亿美元以上收购 Inception 进行深入谈判，另有与业绩挂钩的追加对价，三位创始人预计全职加入；Mercury API 将于 12 月 28 日后关闭。
- **为什么值得追踪**：这是英伟达首次大规模收购一家模型公司，标志其战略从算力供应商向“算力 + 模型”延伸；扩散式 LLM 的归属将决定这条替代路线是独立发展还是并入巨头体系；收购价格与创始人去向也将影响开源 Nemotron 系列的后续演进。
- **事实 vs 传闻/待验证**：收购谈判、价格区间与创始人去向均来自 The Information 援引知情人士的报道（经 The Decoder 转述），双方均未置评，未签约；“快 5–10 倍”是 Inception 的自称，未经独立验证；Mercury API 关闭日期来自其官方通知；11 月 21 日批次的英伟达文章已提及收购传闻，本次为细节展开。
- **后续值得更新的证据**：交易是否签约、最终价格与结构；三位创始人是否如报道所言加入英伟达；Mercury 模型是否并入 Nemotron 系列开源；扩散式 LLM 路线在英伟达体系内的定位。
