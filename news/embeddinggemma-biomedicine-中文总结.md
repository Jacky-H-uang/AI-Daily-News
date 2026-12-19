# Google DeepMind 发布 EmbeddingGemma for Biomedicine：270M/440M 把影像、病历与单细胞塞进同一向量空间，可离线跑在医院内

- **分类**：新闻 / 医疗 AI、开放模型、多模态嵌入
- **机构**：Google DeepMind
- **发布日期**：2026-12-17
- **收录日期**：2026-12-19
- **原文链接**：https://blog.google/innovation-and-ai/technology/health/embeddinggemma-biomed/
- **配图**：![Google 官方评测表：EmbeddingGemma for Biomedicine 在放射、皮肤、眼科、病理与单细胞基准上与 EmbeddingGemma 2、MedSigLIP 对比](images/embeddinggemma-biomedicine.webp)
- **图片来源**：Google 官方发布页评测表

## 核心结论

Google DeepMind 12 月 17 日发布 EmbeddingGemma for Biomedicine，一个面向健康 AI 开发者与研究者的开放轻量多模态嵌入模型：把医学影像、临床文本与单细胞基因表达谱映射到同一 768 维向量空间，支撑私有、本地的搜索、分类、聚类与智能体应用。模块化加载——纯文本 270M 参数、文本加图像 440M，均打包在 740M 统一 checkpoint 里（保留 EmbeddingGemma 2 的 300M 音频编码器作工具兼容）；权重内存约 550MB/880MB，LiteRT-LM 压缩版 200MB 以下，可跑在医院服务器、工作站甚至手机上、完全离线。权重已上 Hugging Face、Gemini 平台与 Kaggle，遵循 HAI-DEF Terms of Use。

## 卖点是「数据不出楼」，不是再造一个聊天医生

官方把问题定义得很清楚：通用嵌入模型多在网页文本与日常照片上训练，抓不住医学影像细节、临床术语与缩写；而患者数据又因隐私必须留在医院防火墙内。EmbeddingGemma for Biomedicine 基于 Gemma 4 架构、由端侧多模态架构 EmbeddingGemma 2 专精化而来，8192 token 上下文可一次嵌入完整放射报告、多资源 FHIR 患者摘要、整节临床指南或四视图乳腺筛查影像；Matryoshka 表示可把 768 维截到 512/256 维，索引存储最多省 3 倍。与 MedGemma 2 搭配时它充当可溯源的检索层，做院内 RAG 与 agentic RAG，敏感记录不离开机构环境。演示给了胸片分类、相似病例搜索、临床指南搜索与数字病理四个可交互 demo，并注明仅为示意、非成品或获批产品。

## 32/33 的成绩单要连同口径一起看

官方称它在放射、皮肤、眼科、组织病理、临床笔记与转录组学的 33 个主要生物医学基准中 32 个胜过基线，在 27 个影像与临床文本任务中 26 个胜过体量近两倍的 MedSigLIP，六个单细胞 linear-probe 基准全部领先 scFoundation、Geneformer 等专用模型；10 个临床与多模态 RAG 基准上，检索增强后 MedGemma 2 26B A4B 全部优于无检索，合成纵向病历问答只用检索到的 top-5 记录达 95.0% 准确率、接近给全部记录的 97.4% 上界。生态例子是乌干达 Crane AI Labs 用它做离线端侧检索，让一线卫生工作者无网搜索国家临床指南、转诊记录与临床影像。工具链支持 Hugging Face Transformers、Sentence Transformers、LiteRT-LM、vLLM、SGLang、MLX、llama.cpp 与 Ollama。

## 事实 vs 传闻/待验证

- **发生了什么**：2026 年 12 月 17 日，Google DeepMind 发布开放生物医学嵌入模型 EmbeddingGemma for Biomedicine（文本 270M、文本加图像 440M、768 维），权重上架 Hugging Face、Gemini 平台与 Kaggle，遵循 HAI-DEF 条款。
- **为什么值得追踪**：医疗多模态的瓶颈常不在生成、而在私有数据的安全检索；一个能在院内离线跑、把影像/病历/单细胞统一索引的小嵌入模型，是医院级 RAG 与医学智能体的地基件，也与 MedGemma 线拼成 Google 的开放医疗栈。
- **事实 vs 传闻/待验证**：参数、体积、上下文、下载渠道与条款为官方事实；32/33、26/27、95.0% 等均为 Google 模型卡自报基准（部分为内部基准、基线为内部评测），尚无独立复跑；HAI-DEF 不是 Apache/MIT 式宽松开源许可，临床使用边界需看条款原文。
- **后续值得更新的证据**：第三方在真实医院私有数据上的复现；HAI-DEF 条款下商业与临床部署的实际案例；与 MedGemma 2 组合的院内 RAG 落地效果；中文临床文本与影像的适配评测。
