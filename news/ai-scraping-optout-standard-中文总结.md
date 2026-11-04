# 四大模型厂商联手推统一 AI 抓取退出信号：robots.txt 里写一次，全网通用

- **分类**：新闻 / 行业标准
- **机构**：Google、OpenAI、Anthropic、微软
- **发布日期**：2026-10-30（提案更新；11 月 3 日多家报道跟进）
- **收录日期**：2026-11-04
- **原文链接**：https://www.mlllm.io/articles/3667-openai-google-microsoft-and-anthropic-back-unified-ai-scraping-opt-out-signal-in-robots-txt/
- **配图**：![AI 抓取退出信号](images/ai-scraping-optout.webp)

## 核心结论

Google、OpenAI、Anthropic 与微软已表态支持一种统一的 AI 抓取退出信号：网站发布者只需在 robots.txt 里写一个共同的“策略令牌”（policy token），即可向多家厂商表达“不要用我的内容训练 AI”，而不必再为每家爬虫各写一套规则。提案由 Anthropic 标准技术负责人 Kevin Kelley 经 IETF 的 AI 偏好（AIPREF）工作组提交，草案为 draft-kelley-aipref-training-preference-signal-00，10 月 30 日更新。需要注意时间线：目前真正落地的只有 Anthropic，其余三家都是“承诺未来支持”，且该文件仍是个人提交的 Internet-Draft，并非已正式通过的 IETF 标准。

## 各家的时间表并不相同

- **Anthropic**：已开始支持该信号，其爬虫须遵守；全面落地仍需开发工作。
- **OpenAI**：承诺在未来几个月内实施，现有的 GPTBot 等爬虫控制继续有效。
- **Google**：计划 2027 年初支持，10 月 30 日已在 Google Search Central 博客说明。
- **微软**：时间表最具体——2026 年 12 月 15 日在 Bing 网站管理员工具开放过渡设置，2027 年 2 月 1 日正式生效，2027 年 3 月 1 日为从 NoArchive/NoCache 迁移的截止日。

## 为什么值得追踪

过去几年，发布者与 AI 公司的拉锯集中在“你爬了我的内容有没有经过同意”：各家爬虫标识（GPTBot、Google-Extended、ClaudeBot 等）各行其是，发布者要逐家配置，合规成本高、漏洞多。一个通用令牌若真落地，会降低发布者的维权门槛，也让“训练数据来源是否合规”变得可审计。但它目前仍是自愿性技术信号：不具法律强制力，不区分“训练”与“其他抓取”的细节、合规如何核查等问题均未解决。真正的考验在 2027 年初：Google 与微软是否如期上线，以及 OpenAI 的“几个月内”会不会拖成“明年再说”。

## 已证实与待验证、后续看什么

- **发生了什么**：四家厂商表态支持统一 AI 抓取退出信号，提案经 IETF AIPREF 工作组提交，10 月 30 日更新草案。
- **为什么值得追踪**：它可能把“AI 训练合规”从逐家谈判变成一次配置，是内容产业与 AI 产业关系的重要转折点。
- **事实 vs 公司自述/待验证**：提案作者、草案编号与各家时间表来自公开报道与厂商博客；“全网通用”目前只是承诺，实际覆盖范围、法律效力与核查机制均未确立。
- **后续值得更新的证据**：微软 2026 年 12 月 15 日过渡设置是否如期开放；Google 与微软 2027 年初的上线；OpenAI 的实施公告；IETF 是否推进该草案为正式标准。
