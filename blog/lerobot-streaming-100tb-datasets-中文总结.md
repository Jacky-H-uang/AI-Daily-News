# 流式训练 100TB+ 机器人数据集：LeRobot 的 episode 级加载器

- 分类：博客
- 作者/机构：LeRobot 团队（Pepijn Kooijmans 等，含 Thomas Wolf）
- 发布日期：2026-12-22（稍早补收）
- 收录日期：2026-12-29
- 原文链接：https://hf.yi-lab.net/blog/lerobot/streaming-dataloader
- 配图：![LeRobot 流式数据加载架构图](images/lerobot-streaming-100tb-datasets.webp)
- 图片来源：原文图

## 核心结论

机器人数据规模让“先下载再训练”失效：三相机 20fps 每小时产生 216000 张图，车队数据达数百 TB。LeRobot 的 StreamingLeRobotDataset 把数据按 episode 切分流式喂给训练进程，实测在约 10.7TB 数据源上训练 π0.5，等数据只占 step time 的 0.52%。注意：100TB 是设计目标，作者未声称跑过 100TB 的 epoch。

## 只取需要的字节：episode 级流式

加载器用 MP4 sidecar 索引定位字节，只取某个 episode 的压缩视频进有界内存池（在 RAM 内拼成 mini-MP4），Parquet 统计信息帮助跳过无关 row group。样本以 anchor frame 构建，每个 anchor 每 epoch 恰用一次；混合策略默认按剩余 anchor 加权，或 shuffled round-robin——作者明说两者都不是全集均匀 shuffle，收敛收益未经证实。worker 预取、解码并有序交付。

## 四个要求与实测数字

设计要同时满足四点：喂饱 GPU、混合不同 episode、覆盖不重不漏、内存有界。实测中，π0.5 在 4×H100 上流式读取约 10.7TB 的 RealOmni 数据训练 8 小时，消费超过 100 万样本、42.5 samples/s/node，等数据占 step time 0.52%，且包含 checkpoint 与重启一致性。吞吐方面，8-vCPU、4 worker 的 SO-101 达到 607 samples/s（1 worker 为 283），三相机 R3 达 1130–1354 samples/s，约为原来的 2.3–2.5 倍。

## 启用方式与边界

功能已在 main 分支，用 `--dataset.streaming=true` 启用。边界同样清楚：采样混合不是真均匀 shuffle，对收敛的影响作者未下结论；100TB 级别的完整 epoch 尚未实测，现有证据来自 10.7TB 数据源与 8 小时训练。

## 值得带走的判断

具身智能的数据瓶颈正从“采多少”转向“怎么喂”：episode 级流式加载把存储与训练解耦，让数百 TB 的车队数据不必落地即可训练。这套“索引定位字节＋有界内存池＋anchor 覆盖”的组合，对其他视频型具身数据集同样可借鉴。
