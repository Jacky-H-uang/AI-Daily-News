# micro1 逾 1 亿美元收购 OpenHands：数据厂商买下开源编码 Agent 平台，要的是真实轨迹

- **分类**：新闻 / AI 创业与并购
- **机构**：micro1、OpenHands
- **发布日期**：2026-12-21（本条为 12 月 24 日补收录，日期稍早）
- **收录日期**：2026-12-24
- **原文链接**：https://www.micro1.ai/blog/micro1-acquires-openhands
- **配图**：![micro1 与 OpenHands 收购宣布图](images/micro1-openhands-acquisition.webp)
- **图片来源**：Inc. 报道所附 micro1 / OpenHands 收购宣布图

## 核心结论

为前沿实验室与企业提供训练数据、评估 Agent 的数据厂商 micro1，12 月 21 日宣布已达成收购 OpenHands 的协议，交易估值逾 1 亿美元（含留任包，此为 micro1 官方公告口径，非传闻）。OpenHands 是构建与运行 AI 编码 Agent 的开源平台，模型无关、可本地/云/企业环境部署，官方称已有逾 9.5 万 GitHub stars、逾 6000 万次下载。联合创始人兼 CEO Robert Brennan、联合创始人兼首席科学家 Graham Neubig（卡内基梅隆大学计算机科学教授）连同约 25 名团队成员加入 micro1：Neubig 任研究副总裁（VP of Research），Brennan 负责把 OpenHands 与 micro1 的 Agent 评估产品 Cortex 合并成企业构建、评估、改进 Agent 的单一平台。micro1 本就是 OpenHands 最大客户之一，这笔收购买的不只是平台，更是 Agent 在生产环境里干真实任务留下的轨迹数据。

## 从专家数据到真实轨迹：收购的真正标的

micro1 的业务是「人才与数据基础设施」：旗下 Realm、Cortex、Robotics 三个实验室，靠人类专家生产高质量训练数据、评估 Agent，官方称年化收入（annual run rate）已过 10 亿美元。它给出的收购逻辑很直白：高信号数据越来越多来自真实场景——Agent 与人一起在生产环境完成真实任务时，暴露的是模型在受控环境之外的真实表现。micro1 此前已用 OpenHands 部署的数据构建更真实的训练环境与评估，收购后要把这条管线放大数倍；对企业侧，OpenHands（部署）+ Cortex（评估）拼成「部署—评估—反馈改进」的自改进闭环，且闭环跑在客户自己的云或基础设施里。换句话说，数据厂商的竞争正从「谁能雇到更多专家标注」转向「谁掌握真实 Agent 工作流的入口与轨迹」。

## 开源命运与交易结构：承诺不变，细节未明

对现有用户，micro1 承诺产品体验不变，并计划给愿意用开源 Agent 构建、贡献数据的开发者免费产品额度——这等于把开源社区的轨迹数据也纳入其训练数据飞轮，数据贡献的边界与知情同意方式值得盯。交易结构上，官方只说「已达成收购协议」、未公布交割日期；据 SiliconANGLE 报道，交易以股票为主，所发股票对 micro1 的估值为 80 亿美元（其数月前一轮融资估值据报道约 40 亿美元），OpenHands 此前累计融资约 2340 万美元，投资方包括 Madrona、Fujitsu Ventures 与 Hugging Face 联合创始人 Thom Wolf。逾 1 亿美元含留任包、且以股票为主，意味着这不是 1 亿美元现金买断，开源项目的长期维护投入仍要看交割后的实际动作。

## 事实 vs 传闻/待验证

- **发生了什么**：2026 年 12 月 21 日 micro1 宣布达成收购开源编码 Agent 平台 OpenHands 的协议，估值逾 1 亿美元含留任包；Brennan、Neubig 及约 25 人加入，Neubig 任 VP of Research，Brennan 主导 OpenHands 与 Cortex 整合；现有用户体验承诺不变，另有开发者免费额度计划（本条 12 月 24 日补收录）。
- **为什么值得追踪**：头部数据厂商收购开源 Agent 平台，标志训练数据竞争从专家标注扩展到真实 Agent 轨迹与评估闭环；Neubig 这类 Agent 研究重镇转入数据公司，也会改变开源 Agent 研究的人才与议程分布。
- **事实 vs 传闻/待验证**：收购协议、逾 1 亿美元含留任包、人员去向、9.5 万 stars/6000 万下载为 micro1 官方公告与 Business Wire 通稿可核的事实；以股票为主、micro1 估值 80 亿美元、OpenHands 累计融资约 2340 万美元为据报道口径；「自改进闭环」「年化收入过 10 亿美元」为公司自述，未独立核验；交割时间与开源许可/治理是否变化尚未公布。
- **后续值得更新的证据**：交易交割公告与最终结构；OpenHands 开源仓库的提交活跃度、许可与社区治理变化；开发者额度与数据贡献的同意/脱敏规则；Cortex 与 OpenHands 合并平台的企业客户落地。
