# 四大实验室统一 AI 训练退出信号：一个 robots.txt 规则可拒所有爬虫训练

- **分类**：新闻 / 行业规则
- **机构**：OpenAI、Google、Microsoft、Anthropic
- **发布日期**：2026-10-30
- **收录日期**：2026-10-31
- **原文链接**：https://aiweekly.co/alerts/openai-google-microsoft-anthropic-back-one-ai-opt-out-token
- **配图**：![AI 训练退出信号](images/ai-training-opt-out.webp)（示意图（AI 生成）：robots.txt 训练退出信号示意图；文件在 drafts/2026-10-31/images/ 中，push 时需随本地 git 一并放入仓库 images/ 目录，连接器 push 不含图片文件）

## 核心结论

OpenAI、Google、Microsoft、Anthropic 在 10 月 30 日同日宣布支持同一个 robots.txt 训练偏好信号 `__usage_ai-training`：网站主只需写一次，即可向四家表达“不要用本站内容做基础生成式 AI 训练”。这是大模型时代第一次出现跨实验室的统一退出机制，但它仍是一份 IETF 个人草案、自愿性质，且只管训练、不管抓取与搜索，也不删除已入库的数据。

## 一个 token 如何工作

网站在 robots.txt 中写 `User-Agent: __usage_ai-training` 加 `Disallow: /`（也可只禁部分目录），即表达退出；用 `Allow:` 可做例外。该信号源自 Anthropic 标准负责人 Kevin Kelley 起草的 IETF Internet-Draft《Machine-Readable Training Preference Signal》（2026-10-30，2027-05-03 到期），IETF 明确指出个人草案不代表 IETF 背书、无正式标准地位。

## 四家的时间表并不一致

Anthropic 称已开始实施；OpenAI 称“未来几个月内”实施，现有各家爬虫规则继续有效；Microsoft 称新偏好自 2027-02-01 起随抓取生效，并另设 AI Grounding 偏好；Google 称 2027 年内支持，且若未单独指定 Google-Extended，将把该信号视同屏蔽 Google-Extended。Meta 方面仅有传播负责人表态支持统一信号，未明确是否遵守。

## 发生了什么、为什么值得追踪、事实与自述如何区分、后续看什么

- **发生了什么**：四家实验室同日背书同一训练退出 token，网站主不再需要逐家屏蔽爬虫。
- **为什么值得追踪**：它把长期“爬虫大战”变成一个可执行的出版方权利工具，直接影响内容站、媒体与数据集治理；若成为事实标准，训练数据合规成本结构会改变。
- **事实 vs 公司自述/待验证**：四家公告与草案文本是事实；“统一信号能有效保护出版方”仍是承诺而非已验证效果——各家生效时间不同，且信号自愿、不覆盖已训练数据、不阻止为搜索或 AI 回答而抓取引用。
- **后续值得更新的证据**：IETF AIPREF 工作组是否将其推进为正式标准、Meta 等其它实验室是否跟进、各家实际生效后的合规表现、出版方采用率与纠纷案例。
