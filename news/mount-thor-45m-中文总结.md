# Mount Thor 获 4500 万美元：给 AI Agent 建苹果芯片云

- **分类**：新闻 / 融资、AI 基建
- **机构**：Mount Thor（美国）
- **发布日期**：2026-11-12
- **收录日期**：2026-11-16
- **原文链接**：https://www.businesswire.com/news/home/20261112125652/en/Mount-Thor-Raises-%2445-Million-to-Build-Cloud-Infrastructure-for-Agentic-AI-on-Apple-Hardware
- **配图**：![Mount Thor 获 4500 万美元](images/mount-thor-45m.webp)

## 核心结论

旧金山初创公司 Mount Thor 11 月 12 日宣布完成 4,500 万美元股权融资，覆盖种子轮与 A 轮：A 轮由 CRV 与 Conviction 联合领投，种子轮由 Chad Byers 与 Offline Ventures 联合领投，CSC Leasing、Enea Capital、Long Journey Ventures、Upper90 参投，另有来自 Cognition、Core Automation、Daytona、Meta、OpenAI、Together AI 与 Vercel 的战略天使投资人；公司还另外融了非稀释性资金用于购买硬件。Mount Thor 做的事很特别：把 macOS 与苹果芯片做成数据中心规模的弹性云——像租 Linux 虚拟机一样，按天租一台裸机 Mac 或带管理员权限的隔离 macOS 虚拟机。创始人兼 CEO Peter Voell 的判断是，Agent 需要和人一样的工具与环境，而很多工具只在 macOS 上有；苹果芯片（他点名 M5 Ultra）正在成为高性能、更省电、成本更低的生产级推理平台。

## 为什么是苹果芯片：Agent 需要一台“自己的 Mac”

Mount Thor 的立论建立在两个趋势的交叉点上。一是 Agent 正在从“对话”变成“在电脑上干活”：长寿命 Agent、按需创建的 Agent 都需要访问人类使用的工具与环境，而 macOS 是大量专业工具的原生平台；二是苹果芯片的推理性价比正在进入生产级视野。公司列出的用例很具体：研究实验室为前沿 computer-use 模型搭建多样化、高质量的强化学习环境；Agent 基建商提供安全的 macOS 沙箱来测试新能力；Agentic 产品让 macOS 实例连续运行数周，使 Agent 可以跨用户设备、用同一 Apple 身份工作；AI 原生开发平台在苹果设备上更快地构建、测试与模拟软件；企业把工作负载迁移到针对苹果芯片优化的开源模型以降低推理成本。公司称其首个数据中心在不到六个月内部署完毕，团队此前在 Cerebras、CoreWeave、Fluidstack、Nebius、OpenAI 与 xAI 做过基建。

## 融资的另一面：新玩家的入场券

这笔融资的规模在 11 月的 AI 基建融资里不算大（同期 Mirendil 10 亿美元、LangChain 3 亿美元），但它的信号意义在于赛道本身：连苹果芯片都要有自己的“云厂商”了。天使名单几乎是一份 Agent 生态的点名册——Cognition、OpenAI、Together AI、Vercel、Meta 的人都在其中，说明这家成立于 2026 年的公司从一开始就嵌在 Agent 产业链里。资金将用于扩大算力 footprint 与招人，重点是为苹果芯片上的开源模型建最好的推理实验室。值得留意的风险是，Mount Thor 的模式高度依赖苹果的硬件路线与 macOS 的许可边界——它卖的是“苹果生态的云化”，而苹果自己随时可能改变规则。

## 事实 vs 公司自述/待验证

- **发生了什么**：Mount Thor 11 月 12 日宣布完成 4,500 万美元种子轮 + A 轮融资（CRV 与 Conviction 联合领投 A 轮），另有非稀释性资金用于硬件采购；公司提供数据中心规模的 macOS 与苹果芯片弹性算力。
- **为什么值得追踪**：它是“Agent 需要自己的电脑”这一判断下最具体的基建赌注，把苹果芯片从消费电子拉进了 AI 算力供给侧；天使名单与团队背景（Cerebras、CoreWeave、OpenAI、xAI）说明这不是一家孤立的硬件租赁公司，而是 Agent 生态的配套层；如果 computer-use Agent 成为主流，macOS 沙箱可能成为与 Linux 容器并列的标准环境。
- **事实 vs 公司自述/待验证**：融资金额、轮次、领投方与参投方、首个数据中心部署速度为公司官方公告；“最大规模的苹果芯片弹性机队之一”“M5 Ultra 成为生产级推理平台”为公司说法；客户名单、收入与算力规模未披露；苹果对 macOS 云化的许可态度未在公告中说明。
- **后续值得更新的证据**：Mount Thor 的客户名单与收入数据；苹果芯片推理实验室的实际性能与成本数据；苹果是否对 macOS 数据中心化作出回应；同类玩家（如 MacStadium 等）是否跟进 Agent 场景。
