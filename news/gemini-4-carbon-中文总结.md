# Google DeepMind 发布 Gemini 4 Carbon，优先开放网络安全防御能力

> **分类**：News／模型发布与安全  
> **机构**：Google DeepMind  
> **发布日期**：2026-10-28  
> **收录日期**：2026-10-29  
> **原文**：[Google 官方公告](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-carbon/)

![Gemini 4 Carbon 官方发布配图](images/gemini-4-carbon.jpg)

*图片来源：[Google 官方公告](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-carbon/)。*

**核心结论**：Gemini 4 Carbon 把网络安全与长时程工程任务作为主要升级方向，但目前只向部分防御者和受信任伙伴逐步开放；其能力和安全改进仍以官方披露及基准结果为主，不能等同于真实环境中的全面可靠性。

## Carbon 把升级重点放在两类高难度任务

- Google 称 Carbon 在 Artificial Analysis 智能指数 v5.0 以 59 分排名第一，并强化编码、智能体和科学任务能力。
- 长时程方向面向大型代码库的根因分析、漏洞修复和多步骤工程工作，内部团队已测试持续数天的任务执行。
- 网络安全覆盖发现漏洞、验证可利用性和生成补丁，而不只是回答安全知识问题。

## 先给防御者使用，开放节奏也是安全设计

Carbon 本周首先面向部分网络安全防御者，再通过 Fairwind Program 扩大至受信任伙伴，之后才计划进入开发者、企业和消费者产品。Google 同时提到参与美国政府的自愿发布前测试流程，说明高能力模型开放速度与滥用防护正在一起被设计。

## 基准提升不等于真实防御效果已经确定

官方列出的 SEC-bench Pro、ExploitGym 和 CWE-bench 成绩分别对应找漏洞、利用验证和修补，但安全基准是在无防护限制下评估的。内部所称安全代码生成、减少编造和提示注入抵抗等结果，也需要外部测试、实际误报率及补丁质量来验证。

## 开放后更应观察工作闭环，而不只是分数

- 模型能否在真实代码库中减少人工筛查，并生成可维护、可回归验证的补丁。
- 长时任务中的权限边界、人工接管和错误恢复是否可靠。
- 扩大访问后，防御能力与潜在滥用风险如何被持续评估。
