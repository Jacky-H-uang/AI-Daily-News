# OpenAI 推出 ChatGPT Wallet：Agent 替你下单，卡号不交给商家

- **分类**：新闻 / 产品、Agent 商业
- **机构**：OpenAI（美国）
- **发布日期**：2026-11-13
- **收录日期**：2026-11-16
- **原文链接**：https://www.unite.ai/openai-launches-chatgpt-wallet-for-agent-assisted-purchases/
- **配图**：![OpenAI 推出 ChatGPT Wallet](images/openai-chatgpt-wallet.webp)

## 核心结论

OpenAI 11 月 13 日推出 ChatGPT Wallet，让它的常驻 Agent“dots”可以替用户完成购买：用户绑一次卡，之后每次下单前查看商品、总额与所用卡片，再用人脸或指纹等生物识别确认；确认后支付网络发一张一次性的支付令牌（替代卡号、安全码与有效期）给商家结算，真实卡号既不交给商家、也不交给 Agent。Wallet 与美国运通、万事达与 Visa 合作开发，首批只向美国 18 岁以上的 ChatGPT Pro 订阅用户逐步开放，且只在 dots 对话里可用，普通 ChatGPT 对话、ChatGPT Work 与 Codex 线程里都没有。这是 ChatGPT 从“帮你挑东西”走到“替你付钱”的关键一步——Agent 经济从搜索与比价，进入了交易闭环。

## 钱包怎么工作：一次绑卡、每单确认

流程分三步：用户先把一张符合条件的美国发行的卡加进 Wallet；dots 找到商品、发起购买时，用户逐单核对商品、总额与卡片，再做一次生物识别确认；确认后支付网络生成支付令牌，商家用令牌收款，持卡人原有的积分与争议权益保持不变。OpenAI 强调几处边界：每笔交易都要单独授权，商家不得把这张令牌存下来挪作他用；Wallet 本身不是银行账户，不持有资金、不放贷；用户直接与商家交易，商家保留定价、履约、退货与客服的控制权。更远的计划是“委托购买”：用户预设消费上限、品类或时间段，之后 Agent 在规则内自行下单——但那只是 OpenAI 的预期，不是已上线功能，上线初期没有一次授权就自动买买买的选项。

## 真正的难关不在支付，在商家认不认

Wallet 解决的是“怎么付”，但 Agent 购物的另一半问题是“商家让不让付”。OpenAI 自己也承认：很多网站会无意中拦截 Agent 下单，风控系统会把 ChatGPT 的云浏览器当成机器人拦截，导致已批准的交易失败、被拒或被取消。为此 OpenAI 同步发布了《Commerce Partner Playbook》，并在做几件配套工作：通过 Forwarded HTTP 头向商家传递用户信号（观测到的 IP、IP 国家、时区、浏览器信息等），帮助风控系统识别合法的 Agent 购买；与反欺诈厂商 Forter、Riskified、Sardine、Signifyd 以及支付服务商 Adyen、Checkout.com、Stripe 合作，让它们的系统认出 Wallet 交易。OpenAI 称上线初期不从交易中抽成。换句话说，Wallet 的技术闭环已经打通，商业闭环还要看商家与风控系统愿不愿意接纳。

## 事实 vs 公司自述/待验证

- **发生了什么**：OpenAI 11 月 13 日推出 ChatGPT Wallet（与 Amex、Mastercard、Visa 合作），首批面向美国成年 Pro 用户、在 dots 对话内逐步开放；同步发布商家版《Commerce Partner Playbook》。
- **为什么值得追踪**：这是第一个由主流 AI 公司推出的“Agent 支付”产品，把 Agent 从“助手”变成了“能花钱的执行者”；它能否跑通，决定了 Agent 电商是真实赛道还是演示概念，也直接关系到支付网络、风控厂商与电商平台的站位——OpenAI 称每周有 12 亿人使用 ChatGPT，其中大量人用来研究商品与比价。
- **事实 vs 公司自述/待验证**：上线日期、合作方、开放范围、每单生物识别确认、令牌机制为 OpenAI 官方口径；“每周 12 亿用户”为 OpenAI 的说法；商家拦截与风控误判的普遍程度为 OpenAI 自己的提醒与行业现状，实际成功率尚无公开数据；“未来委托购买”为公司预期，未上线。
- **后续值得更新的证据**：Wallet 在真实商家结算中的成功率与被拒率；是否扩展到 Pro 以外的订阅层级与美国以外的市场；委托购买（预设额度与品类）何时上线；Anthropic、Google 等对手是否推出对应的 Agent 支付方案。
