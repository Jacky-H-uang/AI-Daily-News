# Cognitive Revolution：网络将认识你——Agent 前沿、6.3 的品味与给 AI 立 Glass–Steagall

- **节目**：The Cognitive Revolution（AI:AM 周度精选）
- **主持人**：Nathan Labenz、Prakash Narayanan（串场为 Nathan 克隆语音，节目已披露）
- **嘉宾**：Daniel Miessler（安全研究者、LifeOS 作者）、Zach Lloyd（Warp 创始人兼 CEO）、Scott Stephenson（Deepgram 联合创始人兼 CEO，Deepgram 为节目赞助商）、Tim Duignan（Orbital Industries 计算化学家）
- **发布日期**：2026-12-18
- **时长**：约 1 小时 57 分钟
- **节目链接**：https://www.cognitiverevolution.ai/ai-am-the-network-will-know-you-agent-frontiers-6-3-s-taste-anthropic-pr-glass-steagall-for-ai/
- **完整文字稿情况**：有公开完整文字稿（节目官网自动转写，含时间戳）；本稿依据官网全文转写与节目说明整理。
- **说明**：节目中的陈述未作独立核验，延伸思考是归纳，不代表嘉宾原话。
- **配图**：![The Cognitive Revolution 本期封面](images/cognitive-revolution-network-will-know-you.webp)
- **图片来源**：The Cognitive Revolution 本期节目封面（官网）

## 一句话总结

本期 AI:AM 串起一条线：Agent 开始完成整件任务、网络靠多模态感知「认识你」，人被一层层 AI 包裹而更能干也更依赖；出路不在技术保密而在规则——从个人 Agent 的意图表达、软件工厂的风险评级，到 Prakash 的「AI 版 Glass–Steagall」：只卖智能、什么都不卖的公司。

## 核心要点速览

- **任务完成（task completion）是阈值跨越**：Prakash 称 GPT-6.3 Astra、Gemini 4 Neon、Claude Duet 都有「把整件任务做完到可直接用」的感觉；他给 Astra 一本冷门桌游规则 PDF，它做出了最多六人可玩的网页版。放手（relinquishing control）本身是解锁新模型能力的必要动作，旧提示词与旧评测会框住它。
- **苦涩之墙（bitter wall）**：Daniel Miessler 的 LifeOS 经验——完美的建造者只取决于你描述想要什么的能力；意图表达成为瓶颈，Ideal State Artifact 与多模型议会是他的解法。
- **软件工厂的风险评级**：Warp 的 Zach Lloyd 主张每个 PR 由 Agent 而非人来评风险等级；Warp 内部软件工厂每 PR 成本从约 80 美元降至约 10 美元（节目转述）。工厂的定义不在生成速度而在风险分级与审查路由。
- **网络将认识你**：Astra 6.3 原生吃音视频，演示称能从手指动作推断手机密码与输入文本（节目说明标注：单一帖子、未复现，唇读说法有厂商质疑）。Prakash 的推论是认证层终将消失，隐私只能靠法律与规则保证，而非技术保密——网络能破，但须同意不破。
- **语音的百毫秒约束**：Deepgram 的 Scott Stephenson 论证实时语音里专注工程胜过等更大端到端模型；Agent 互打电话已在发生，语音作为人类可检视的通用接口有持久力；呼叫中心人数未降、单人杠杆上升。声音克隆须水印与行业协议，技术无闭式解。
- **小模型学原子物理**：Orbital 的 Tim Duignan 展示只用量子化学训练的小模型折叠未见过的 10 残基蛋白（chignolin，约 13.5 纳秒折叠，节目说明引官方博客）；验证靠终态未训练却答对、实验速率与水的密度极大值等敏感性质定量复现。
- **Anthropic 的镜厅**：其内部报告称 3 月公开频道 97% 消息涉及人，10 月逾 99% 消息由 Agent 发出或发给 Agent（节目说明引 Anthropic 12-15 报告）。同期 Dario 上 60 Minutes、TIME 年度人物，IPO 在 11 月——Prakash 猜测这影响了坦诚度，属其个人推测。
- **宣誓证词与制衡**：节目读三位被开除 OpenAI 安全研究者的宣誓声明要点（董事会安全委员会缺乏直接通道与全职技术人员等，指控性质、对方有争议）；外部制衡选项从对抗性审计到 Glass–Steagall 式结构分离：只卖智能的公司。

## 分节讨论

### 00:05–16:01 整件任务：Astra 6.3 的品味与放手

开场以桌游规则生成可玩网页版立论：新模型的增量不在单步质量而在任务闭环。Prakash 强调第一天用旧提示词与旧评测测新模型，测到的是自己的边界；放手是使用新能力的前提。节目同时提到 Dwarkesh「模型公开 90 天后才能用于造继任者」的提案作为对照。

### 16:01–26:45 苦涩之墙（Daniel Miessler）

机器能做整件工作后，难的是说清要什么。Miessler 分享 LifeOS 的 Ideal State Artifact、多模型议会与「苦涩教训工程学」：把意图写成可检视的工件，让 Agent 反复对照。安全研究者背景使他对个人 Agent 的权限与数据边界格外具体。

### 26:45–37:06 评级风险（Zach Lloyd，Warp）

什么是软件工厂？Lloyd 的答案是风险评级与路由：Agent 给每个 PR 打风险分，低风险自动过、高风险进人审。成本从 80 美元/PR 降至 10 美元/PR（节目转述）说明工厂经济性正在成立，但前提是评级可信。Warp 的 Open Factory Spec 试图把这套规格开放化。

### 37:06–57:46 跟它说话与它认识你（Scott Stephenson，Deepgram）

从语音驱动 computer use 谈到身份：多模态模型看手指猜密码的演示（未复现）引出 Prakash 的「网络将认识你」——认证层本质是向网络证明你是谁，模型直接知道后，隐私转为规则问题。Stephenson 谈 Deepgram 八年全会议录音的常态化、Agent 互打电话、呼叫中心杠杆化、专注团队 vs 大厂副业产品线，以及声音克隆水印的行业协议路径。Deepgram 为赞助商，节目已披露。

### 57:46–01:07:45 同样的错误转弯（Tim Duignan，Orbital）

只学原子间作用力的小模型模拟液体、材料与蛋白折叠。验证讨论是本段精华：终态未训练、折叠速率与实验约 100 纳秒量级吻合、水密度极大值这类极敏感性质被定量复现——用足够多的实验定量预测换取对不可测轨迹的信心。

### 01:07:45–01:32:06 镜厅与宣誓证词

Anthropic 内部 Agent 消息占比 99% 的报告与 PR 巡演并置讨论：当公司内部沟通主体变成 Agent，外部叙事的可信度如何评估。随后读被开除研究者宣誓声明要点，节目明确标注指控与争议并存，主持人 wrestle 于「该多担心」。

### 01:32:06–结尾 谁能推回去

外部制衡菜单：对抗性审计、Dwarkesh 式延迟内部使用、Prakash 的 Glass–Steagall for AI——把卖智能与卖其他一切结构分离，如当年银行与证券分业。落点是依赖的对称性：每加一层 AI，人更能干也更依赖，制衡须来自结构而非善意。

## 延伸思考

这期是周度拼盘而非单访谈，密度高但每段都浅于专访；价值在主持人串联的框架——意图表达（苦涩之墙）、风险评级（工厂）、身份与隐私（网络认识你）、结构制衡（Glass–Steagall）恰好是 Agent 规模化后的四个治理问题，与同日 Latent Space 的四模态、硅谷101的能力分权同属一个问题族。须注意：密码推断演示未复现、Anthropic 数字为公司自报、宣誓证词为诉讼指控，均已在节目说明中标注边界，引用时须保留。

## 值得记住的三句话

- 完美的建造者，只取决于你描述想要什么的能力——苦涩之墙。
- 网络总会知道你是谁；隐私将靠法律保证，而非技术保密。
- 给 AI 立 Glass–Steagall：只卖智能、什么都不卖的公司。

## 可继续追踪的研究问题

- Astra 6.3 从手指动作推断密码的演示能否被独立复现？
- PR 风险评级的准确率如何审计，低风险自动合并的事故率是多少？
- Glass–Steagall 式结构分离在 AI 行业的可行立法形态是什么？

## 术语简表

- **任务完成（task completion）**：模型把整件任务做到可直接交付，而非只完成单步。
- **苦涩之墙（bitter wall）**：建造者能力饱和后，意图表达质量成为瓶颈。
- **Ideal State Artifact**：Miessler LifeOS 中描述理想状态、可供 Agent 对照的工件。
- **Glass–Steagall for AI**：Prakash 提议的结构分离——只卖智能的公司与卖其他业务的公司分开。
- **chignolin**：10 个氨基酸残基的小蛋白，Orbital 模型折叠演示的对象。
