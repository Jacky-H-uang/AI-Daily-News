# 英伟达开源 Cosmos 3 Nano 四款世界模型：驾驶与机器人仿真可商用

- **分类**：新闻 / 开源模型、世界模型
- **机构**：英伟达（美国）
- **发布日期**：2026-11-05
- **收录日期**：2026-11-07
- **原文链接**：https://huggingface.co/blog/nvidia/cosmos-interactive-world-simulation
- **配图**：![Cosmos 3 Nano](images/cosmos-3-nano.webp)

## 核心结论

英伟达 11 月 5 日在 Hugging Face 上线 Cosmos 3 Nano 家族四款开源权重，均为 16B 可训练参数的后训练版本，采用 OpenMDW1.1 许可（允许商用，需遵守许可条款）。四款模型各有分工：Cosmos3-Nano-Transfer-Auto（离线多视角驾驶数据生成，11 路摄像头 + LiDAR 同步点云）、Cosmos3-Nano-Sim-Auto（流式闭环驾驶仿真）、Cosmos3-Nano-Sim-Transfer（物理仿真器控制 + 文本提示转逼真视频）、Cosmos3-Nano-Sim-Bimanual（双臂机器人动作-视频预测，支持 YAM 与 AgiBot 平台）。配套 Cosmos Framework 与 NIM 部署方案。

## 四款模型，四种仿真分工

Cosmos 3 Nano 不是一个模型，而是一个分工明确的家族：Transfer-Auto 负责离线生成多视角驾驶数据，支持 11 路摄像头与 LiDAR 同步点云；Sim-Auto 做流式闭环驾驶仿真；Sim-Transfer 把物理仿真器的控制信号和文本提示转成逼真视频；Sim-Bimanual 面向双臂机器人，做动作到视频的预测，支持 YAM 与 AgiBot 平台。四款均为 16B 可训练参数的后训练版本，统一采用 OpenMDW1.1 许可，允许商用。

## 开源世界模型瞄准的是数据瓶颈

自动驾驶与机器人训练的最大瓶颈之一是真实数据贵且难覆盖长尾场景。Cosmos 3 Nano 的思路是用可商用的开源世界模型批量生成仿真观测数据，补足真实数据的缺口。英伟达同时配套了 Cosmos Framework 与 NIM 部署方案，意图是让这套仿真能力能直接进到开发者的训练与评估管线里，而不是停留在演示层面。

## 口径与待验证之处

- **发生了什么**：英伟达 11 月 5 日在 Hugging Face 上线 Cosmos 3 Nano 家族四款开源权重，16B 可训练参数，OpenMDW1.1 许可允许商用；配套 Cosmos Framework 与 NIM 部署方案。
- **为什么值得追踪**：四款模型覆盖驾驶数据生成、闭环仿真、仿真转视频、双臂机器人四个具体场景，且许可允许商用，对自动驾驶与机器人团队有直接的实用价值；开源世界模型正在成为英伟达平台战略的一部分。
- **事实 vs 公司自述/待验证**：模型规格、分工与许可条款来自英伟达官方博客与 Hugging Face 页面；这些模型生成的是仿真观测数据，不能替代完整仿真器，实际能否支撑策略训练与评估仍待实测验证；Forkast 等指出相关预印本评估的并非这四个 exact 检查点，性能宣称需谨慎看待。
- **后续值得更新的证据**：开发者在真实训练管线中的实测反馈，尤其是闭环仿真与策略训练的效果；基于这四个检查点的独立评测结果；Cosmos Framework 与 NIM 的采用情况。
