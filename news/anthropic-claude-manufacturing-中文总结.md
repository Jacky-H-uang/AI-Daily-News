# Anthropic 推出 Claude for Manufacturing：17 个制造业技能插件

- **分类**：新闻 / 产品发布
- **机构**：Anthropic（美国）
- **发布日期**：2026-11-12
- **收录日期**：2026-11-13
- **原文链接**：https://claude.com/resources/articles/claude-for-manufacturing
- **配图**：![Claude for Manufacturing](images/anthropic-claude-manufacturing.webp)

## 核心结论

Anthropic 于 11 月 12 日发布 Claude for Manufacturing 插件，包含 17 个技能，覆盖销售报价、质量问题调查、生产报表、维修诊断、供应商比价与设计，基于制造商自有记录工作，连接 Autodesk Fusion、Infor、Microsoft 365、Oracle NetSuite。所有产出须经负责人审核后才发给客户或供应商；同时明确不操作生产设备，设备操作另由 8 月发布的 Model Hardware Standard 研究预览探索。同日，Infor 与 Anthropic 还宣布 Infor Industry AI for Claude 双向连接器，员工可在 Claude 对话里查询运营数据并批准执行交易（先面向部分 Infor Velocity Suite 客户）。这是 Claude 继法律、金融之后又一个垂直行业包，切入点是制造业 79% 企业仍手工录入数据（2025 年 Manufacturing Leadership Council 调查）。

## 17 个技能：从报价到修机，覆盖工厂日常全流程

插件的 17 个技能覆盖销售、质量、运营、供应链、设计与 setup 六大类，有的处理单一任务，有的按顺序跑完多步，直到需要人工审核为止。具体场景包括：报价——估算员让 Claude 读客户需求、比对同类作业成本、起草报价单；质检失败调查——记录故障、查历史报告、排序可能原因、起草纠正措施报告；维修诊断——读传感器导出数据、维修记录、照片与手册，排序可能原因供技术员排查；供应商比价——准备询价单、比较回标；设计比对——用 Autodesk Fusion 从现有模型生成变体并打分、起草决策备忘；生产报表——汇总产量、设备停机与停机造成的成本。Anthropic 表示这些技能只是起点，企业可按自身运营扩展，未来还会增加更多制造业技能。

## 接入工厂核心系统：在自有记录上工作，而不是凭空作答

插件通过连接器接入制造企业的核心软件：Autodesk Fusion（设计变体比对）、Infor（采购订单与库存查询）、Microsoft 365（流程文件、供应商邮件与导出报表）、Oracle NetSuite（按实际订单、库存、生产步骤与作业成本定价）。没有连接器的系统也可以用——把定期导出的数据存到 Microsoft 365，Claude 直接读文件工作。关键设计是 Claude 始终基于制造商自己的记录工作，而不是凭通用知识编造数字；为支持审核，Claude 还能把数字与结论链接回底层数据与文档。

## 人始终在环内：审核后才对外，设备操作明确不在范围内

Anthropic 在控制权上划了两条清晰的线。第一，所有技能都以人工审核收尾：估算员检查并发布报价，质量工程师核实纠正措施报告，任何产出在发给客户或供应商之前都须经负责人批准。第二，Claude for Manufacturing 不操作生产设备——设备操作由 8 月发布的 Model Hardware Standard 研究预览探索，该标准让可编程设备以统一方式描述测量值、设置与安全限制。同日 Infor 发布的自有插件则补上了“执行”一环：配合 Claude for Manufacturing 的查询能力，员工可在 Claude 对话里查运营数据，批准后 Claude 能在 Infor 里执行交易——例如钢材到货延迟两周时，查询受影响的客户订单、调拨其他站点的钢材，获批后向另一供应商下单并重新排产；Claude 的访问权限跟随员工本人在 Infor 中的权限。

## 口径与待验证之处

- **发生了什么**：Anthropic 于 2026-11-12 发布 Claude for Manufacturing 插件，含 17 个技能，覆盖销售、质量、运营、供应链、设计与 setup，连接 Autodesk Fusion、Infor、Microsoft 365、Oracle NetSuite；Team 与 Enterprise 计划用户可安装，技术 webinar 定于 11 月 17 日；同日 Infor 宣布 Infor Industry AI for Claude 双向连接器，先面向部分 Infor Velocity Suite 客户。
- **为什么值得追踪**：这是 Claude 继法律、金融之后又一个垂直行业包，标志着 Anthropic 的行业化路线在加速；制造业 79% 企业仍手工录入数据的切入点真实且痛点明确；“人审后才对外、不碰设备操作”的边界划定，反映了 AI 进入工业场景时的安全共识；Infor 双向连接器的“查询+批准执行”模式是企业 AI 从只读走向可执行交易的关键一步。
- **事实 vs 公司自述/待验证**：发布日期、17 个技能、连接器清单、审核机制、不操作设备、webinar 时间为 Anthropic 官方文章事实；79% 手工录入数据来自 2025 年 Manufacturing Leadership Council 调查（官方引用）；“Infor Industry AI for Claude 双向连接器先面向部分 Infor Velocity Suite 客户”为双方公告说法，具体覆盖范围与上线时间待后续确认；技能在真实工厂的采用效果尚未经独立验证。
- **后续值得更新的证据**：Infor 双向连接器向全部 Velocity Suite 客户开放的时间表；制造业客户的实际采用案例与效率数据；Anthropic 是否继续推出更多垂直行业包；Model Hardware Standard 研究预览的进展。
