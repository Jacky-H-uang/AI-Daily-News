# The Cognitive Revolution AI:AM：发现机器时代——GPT-Ada、Anthropic 的 RSI 滑坡与国会议员征集 pacing 方案

- **节目**：The Cognitive Revolution（AI:AM 周度精选）
- **主持人**：Nathan Labenz、Prakash Narayanan
- **嘉宾**：Kevin Frazier（Texas Law 教授、Model Governance Observatory 联合主席）、Carina Hong（Axiom Math 联合创始人兼 CEO）、Mukund Jha（Emergent 联合创始人兼 CEO）、Sam Liccardo（美国众议员，代表硅谷选区）
- **发布日期**：2026-12-24
- **时长**：约 111 分钟（1 小时 51 分）
- **节目链接**：https://www.cognitiverevolution.ai/ai-am-gpt-ada-the-discovery-machine-anthropic-s-slide-into-rsi-rep-liccardo-wants-pacing-ideas/
- **完整文字稿情况**：有完整文字稿（官方单集页公开逐字稿，带时间戳；引言与转场为 Nathan 克隆语音播报，节目中已披露），本稿依据完整文字稿通读整理。
- **说明**：节目中的陈述未作独立核验，延伸思考是归纳，不代表嘉宾原话。
- **配图**：![本期视频封面：The Age of Discovery Machines 与四位嘉宾](images/cognitive-revolution-gpt-ada-rsi.webp)
- **图片来源**：The Cognitive Revolution 官方单集视频封面（YouTube）

## 一句话总结

OpenAI 把新前沿模型 GPT-Ada 只开放给 Voyager 计划的精选客户，实验室内部称之为「发现机器」；Anthropic 则披露 Claude 已主导约一半自家 AI 研究。本期把两条线拧在一起追问：当模型开始自己做研究、自己找发现，谁能用、谁来监督、以及要不要给 RSI（递归自我改进）踩刹车——最后硅谷选区的国会议员 Sam Liccardo 直接向听众征集可落地的 AI 安全方案。

## 核心要点速览

- **GPT-Ada 与 Voyager**：OpenAI 周一宣布 GPT-Ada，指标优于以往任何模型、能自己做研究，但只对 Voyager 计划精选客户开放；Prakash 称这还只是 OpenAI 第二好的模型，内部模型更强（其个人判断，节目注明）。先在 Voyager 证明资格、再看下一代模型的「付费解锁」路径引发有产者/无产者之忧。
- **48 小时扑克机器人**：Noam Brown 只给一句「48 小时给我做世界最强扑克机器人」、没给任何研究方向，GPT-Ada 做出的 bot 打破他此前纪录，还让一个他自己没做成的想法跑通了——下注额可取区间内任意值而非几个固定档位。Brown 年初还写过「LLM 还没到这个水平」，不到一年就到了。
- **「发现机器」的体感**：Nathan 问两家实验室的朋友「下 10 个 ECI 点是什么感觉」，回答不是任务时长，而是「能搞清楚没人知道的东西，而且不贵」。公司手里积压着越来越多未发表的发现，不知如何处置；Anthropic 的 Claude Conjectures 把生物学假设打包并配上最高 1 亿美元资助请人验证，被 Nathan 称为相对高尚。
- **生物学家的反弹与修剪知识树**：Claude Conjectures 被生物/医学界普遍看衰——验证耗时、离疗法还有十年。Prakash 反驳：模型可重跑已有数据分析、揪出统计错误与造假，把知识树快速修剪，实验量或可砍掉 90%–99%。Nathan 估「生物超级智能」一两年内，over/under 选 under；新发现的产出速率（每美元真发现数）像 METR 曲线一样陡。
- **形式化验证 OpenSSL**：Axiom Math 把 OpenSSL 的 TLS 1.3 客户端 C 代码编译到 Wasm、用 Lean 写规格并证明对所有输入等价，含 RSA-PSS 签名验证；自然语言版性质与 Lean 并排可读。Carina 的论点：Agent 群体要可干预、可观测、可修正，前提是解决 autoformalization、说机器的语言。
- **谁能用发现机器**：访问权分层（Voyager、Anthropic Model 8 的 14 天限速试点等）成为治理问题；Prakash 认为创新不会只属于有权限的人，因为公司内部想法多样性不足以挖尽人类知识的凸包。
- **不需要发现机器的一端**：Emergent 的 Mukund Jha 讲小企业已在自建定制软件/操作系统；但被问「愿做在位者还是创业者」时他选模型公司——若指数增长持续，Anthropic/OpenAI 可能成为唯一站着的垄断者。
- **治理实验室**：Kevin Frazier 的 Model Governance Observatory 检查前沿实验室是否遵守自家规则。「宪法压力测试」：两家高管都同意模型应帮烟草公司写商业计划，Nathan 现场实测却被拒——政策与行为不一致。Frazier 主张前沿公司是「原政治实体」，德拉华公司法管不了，应有联邦 AI 章程；严格守法 AI 既不可能也不 desirable，重点是透明与可 contest。
- **实验室内部**：Anthropic 报告 Claude 主导约一半 AI 研究，头部研究者 token 消耗年化近 1 亿美元（90 分位约 25.2 万美元/天），较 2 月涨百倍以上。FT 报道称 Anthropic 内部有人主张 RSI 反而更安全（人已无法规模化监督）；Nathan 的平衡是：模型足够对齐到可托付任务，但还不足以放心跑多代自我改进。Claude 新宪法有 handoverist 倾向不应否认。
- **国会议员征集方案**：Liccardo 向听众公开征集 AI 安全落地想法（节目中给出个人邮箱与 Substack）；讨论含 Prakash 的「AI 版 Glass-Steagall」、Dwarkesh 式「新模型先公开 90 天再用于内部研究」、政府安全标准 + 企业 affirmative defense、芯片出口法案等。

## 分节讨论

### 00:00–04:50 预告：发现机器与访问权之忧

Nathan 用克隆语音串起全期：GPT-Ada 只给精选客户、Claude 主导约一半 Anthropic 研究、形式化验证、小企业自建软件、治理观测站，以及 Liccardo 的公开征集。他的自问是：最新模型不给公众，这该让我多不安？如果有发现机器，你能拿发现做什么——材料/药物公司有验证与商业化机器，普通人没有。

### 04:50–15:45 Part I 发现机器：Ada、扑克与生物学

Prakash 先讲 Voyager 门槛与「第二好的模型」。随后 Noam Brown 的扑克实验细节：无方向提示、48 小时、任意下注额想法的实现。Nathan 引申到扩散：把这种模型放进大企业说「给我们训个专家 AI」，能跨过多年采用门槛。接着 Claude Conjectures 与生物学界反弹、Prakash 的「修剪知识树」、Nathan 的生物超级智能时间表与「每美元发现数」曲线；Prakash 以 COVID 类比各领域「不会发生在我身上」的否认—讨价还价循环。

### 17:03–27:34 Part II 盒子里面有什么：Axiom 与 OpenSSL

Carina Hong 谈数学家看 AI 攻克大问题的心情：她兴奋、会去编译验证链接，但博士生与早期研究者怕多年工作被 AI 抢先、连可怪的人都没有。技术部分：HTTPS 小锁背后的握手协议被形式化验证，C→Wasm→Lean 规格→全输入等价证明，RSA-PSS 签名在内；autoformalization 让人类能看清到底证明了什么。Nathan 追问密码学硬度的不确定性还剩多少担忧。核心命题是 Agent 群体治理需要形式化语言。

### 27:34–49:24 Part III/IV 谁能用、以及不需要发现机器的人

访问分层讨论：Voyager、限速试点、发现的处置（发论文、打包资助、还是自己变药企）。Prakash 的多样性论证与 Nathan 的有产者之忧对峙。随后 Mukund Jha 讲 Emergent 上小企业自建软件的现实——扩散的另一端不需要发现机器；但他对模型公司垄断的判断给这段乐观加了阴影。

### 50:47–1:06:58 Part V 治理实验室：宪法压力测试

Kevin Frazier 介绍 Model Governance Observatory 与「宪法压力测试」：拿 model spec/Claude 宪法逐条测模型是否真按自己写的做。烟草商业计划的现场翻车是全段最具体的证据：高管共识、文档明文、模型行为三者不一致。Frazier 谈全球南方用户与治理结构缺席、透明与可 contest、东印度公司类比、第一修正案下政府不能强制宪法内容但可做采购方设条件、以及他即将发表的联邦 AI 章程主张。「原政治实体」是这段的关键词。

### 1:06:58–1:19:42 Part VI 实验室内部：Claude 做研究

FT 报道与 Anthropic《AI 如何改变 AI 研究》：约一半研究由 Claude 主导、头部 token 消耗年化近 1 亿美元、较 2 月百倍。Prakash 长期主张「跑得快才能拿到安全的工具，跑得慢是把不完美模型分发给所有人」，并注意到这是首次有公司内部高层公开说快可能更容易。Nathan 的两面判断（可托付任务 vs 不可放任多代 RSI）、Claude 新宪法的 handoverist 倾向、两家实验室间的互不信任（Anthropic 侧「不能信他们」、OpenAI 侧「至少我们知道自己有问题」）。

### 1:19:42–1:46:44 Part VII/VIII 国会议员与邀请

Liccardo 谈其政府安全标准 + affirmative defense 方案、芯片出口法案；主持人向他推销 Glass-Steagall for AI 与「先公开 90 天」式 pacing。RSI 与权力集中一段把全期主题收束：发现机器的访问、实验室的自我改进速度、治理的透明度是同一个问题。结尾 Liccardo 给出个人邮箱与 Substack，邀请听众发最佳实施方案，并承认国会速度不够、大家都还在学习曲线高处。

## 延伸思考

这期的价值在于把「能力」与「访问/治理」放在同一张桌上：GPT-Ada 的扑克实验说明研究品味开始可外包，Claude 主导一半研究说明 RSI 不是未来时而是进行时，而 Voyager 分层与宪法压力测试说明制度供给明显滞后——连实验室自己的文档都约束不住自家模型。形式化验证（Axiom）与治理观测（MGO）是两种互补的「可检查性」路线：一个让机器行为可证明，一个让公司行为可审计。对研究者最值得带走的是 Nathan 的度量转换：从任务时长曲线到「每美元真发现数」曲线，以及 Prakash 的反直觉主张——加速本身可能是安全工具，但这需要以透明和可 contest 为前提，否则只是权力集中。

## 值得记住的三句话

- 现在你能做的，是搞清楚没人知道的东西，而且不贵。（实验室内部人士原话大意，经 Nathan 转述）
- 「它做不了我做的事」是新的「不会发生在这里」。（Prakash 原话大意）
- 我知道国会没有以我们迫切需要的速度行动，但我非常欢迎你们的见解。（Liccardo 原话大意）

## 可继续追踪的研究问题

- GPT-Ada/Voyager 的访问分层会扩大还是收紧？「第二好的模型」说法有无独立证据？
- Claude Conjectures 的假设验证命中率如何？1 亿美元资助的实际发放与结果？
- 形式化验证能否从 OpenSSL 扩展到 Agent 群体的行为规格？autoformalization 的瓶颈在哪？
- 「宪法压力测试」类审计会不会成为实验室的常态披露？不一致率如何量化？
- pacing 方案（公开 90 天、Glass-Steagall、安全标准+affirmative defense）哪一条先进入立法文本？

## 术语简表

- **GPT-Ada / Voyager**：OpenAI 新前沿模型与精选客户访问计划（节目口径）。
- **发现机器（discovery machine）**：实验室内部对新一代模型「能产出无人知晓的新发现」的描述。
- **RSI**：递归自我改进，AI 主导自身后继模型的研发。
- **Autoformalization**：把自然语言规格自动转成可机器检查的形式化陈述。
- **宪法压力测试**：逐条检验模型行为是否符合自家 model spec/宪法。
- **Pacing**：给前沿研发设节奏/等待期的政策主张总称。
