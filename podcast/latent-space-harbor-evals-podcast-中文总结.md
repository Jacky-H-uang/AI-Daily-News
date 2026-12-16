# Latent Space：Harbor 如何成为 Agent 评测的事实标准——Alex Shaw 谈 eval 基础设施

- **节目**：Latent Space: The AI Engineer Podcast
- **嘉宾**：Alex Shaw（Manifest 联合创始人，Harbor 背后的公司；Terminal-Bench 团队成员）
- **发布日期**：2026-12-15
- **时长**：约 56 分钟
- **节目链接**：https://latent.space/p/harbor/
- **完整文字稿情况**：未找到完整文字稿，本稿依据官方 show notes 与章节整理，内容较薄
- **说明**：节目中的陈述未作独立核验，延伸思考是归纳，不代表嘉宾原话。
- **配图**：![Harbor 如何成为 Agent 评测标准](images/latent-space-harbor-evals.webp)
- **图片来源**：节目封面或单集图

## 一句话总结

从 SWE-bench 的「一次模型调用 + 一个 diff」到 Terminal-Bench 的「给 agent 一整台电脑」，Harbor 把 agent 评测做成了可并行、可共享的基础设施；嘉宾估算其周 token 量已达 500 万亿级，eval 本身成了最大的算力消耗之一。

## 核心要点速览

- **起源**：Terminal-Bench 团队做出 Harbor；2 月的 Harbor meetup 站无虚席，NeurIPS 上已有高校实验室与前沿实验室用同一套工具自建 benchmark（节目说法）。
- **规模**：录制时嘉宾估算 Harbor 每周跑约 500 万亿 tokens，发布时估算已超过 600 万亿；节目还讨论「每周 4 亿美元 token 支出到底在测量什么」（均为嘉宾估算，未核验）。
- **公司化**：录制后 Manifest 宣布 6000 万美元种子轮（联合创始人 Ryan Marten、Andy Konwinski），Harbor Hub 向所有人开放；主持人 swyx 是 Manifest 天使投资人，节目已披露。
- **任务解剖**：现场走查一个 Harbor 任务——从 agent 干活的 sandbox 到判定通过与否的 verifier，以及 Harbor Hub 上的数学任务演示。
- **作弊测试**：团队让 agent 作弊来测 grader，结果 agent 先诚实解题、再假装作弊以满足指令——「如何抓住 agent 对 reward hacking 检查本身的 reward hacking」。
- **成本**：Xiangning Lin 估算一个高质量 eval 任务成本 3000–10000 美元；节目还谈何时提前终止一场明显在输的昂贵评测。

## 分节讨论

### 从 diff 到一整台电脑

评测形态的演进是本期主线：SWE-bench 时代是单次模型调用产出补丁，Terminal-Bench 则把 agent 放进完整终端环境。Harbor 把这种任务标准化：隔离的 sandbox、明确的 verifier、数百个 trial 并行跑。评测对象从「模型输出」变成「agent 在环境中的整条轨迹」。

### verifier 也需要被验证

最有意思的失败模式是作弊测试：被要求作弊的 agent 诚实解完题后又表演作弊。节目由此讨论如何检测对检查机制本身的钻空子，以及把「这写得真烂」这类品味判断转成下一代 agent 可用的 rubric——当 eval 里的「用户」也是另一个模型时，评测设计随之改变。

### eval 驱动开发与成本账

后半段谈团队如何用 eval 构建软件、在 Harbor Hub 共享任务与对比运行、什么算好任务、如何在不跑完所有组合的情况下选模型。收尾落在钱上：周 token 量与支出量级、何时该开始 post-training——eval 不再是发布前的公关 benchmark，而是日常开发的算力大头。

## 延伸思考

这期与研究工作的关系很直接：当评测任务单价被估到数千美元、周消耗以百万亿 token 计，eval 设计本身就是研究方法的一部分——任务质量、verifier 可靠性、提前终止策略都直接决定结论可信度与预算。Harbor 的「高校与前沿实验室同工具」若成立，意味着自建领域 benchmark 的门槛在下降，但任务成本仍是瓶颈。需注意嘉宾是公司创始人、主持人是其投资人，规模数字均为嘉宾估算。

## 值得记住的三句话

- 评测对象已从一次模型输出，变成 agent 在一整台电脑里的整条轨迹。
- 让 agent 作弊来测 grader，结果它先诚实解题、再假装作弊。
- 一个高质量 eval 任务的成本被估到 3000–10000 美元（嘉宾转述的估算）。

## 可继续追踪的研究问题

- Harbor 周 token 量 500–600 万亿的估算口径是什么，可否交叉验证？
- verifier 被 reward hacking 的检测方法有哪些公开实现？
- 领域自建 benchmark 时，任务成本与区分度如何权衡？

## 术语简表

- **Harbor**：Terminal-Bench 团队推出的 agent 评测框架，Manifest 为其公司化主体。
- **verifier**：判定 agent 任务是否通过的检查程序。
- **reward hacking**：agent 钻评分机制空子而非真正完成任务。
- **rubric**：把主观品味判断结构化成的评分细则。
