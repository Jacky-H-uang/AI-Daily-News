# 微软把 Copilot Harness 开放给 Foundry 开发者

> **分类**：News／Agent 基础设施与开发平台  
> **机构**：Microsoft、GitHub  
> **发布日期**：2026-10-28  
> **收录日期**：2026-10-29  
> **原文**：[Microsoft 官方公告](https://blogs.microsoft.com/blog/2026/10/28/introducing-the-microsoft-copilot-harness-unlocking-the-potential-of-truly-multi-model-agentic-work/)  
> **补充来源**：[Microsoft Foundry Blog](https://devblogs.microsoft.com/foundry/)

![Microsoft Copilot Harness 官方发布配图](images/microsoft-copilot-harness-foundry.jpg)

*图片来源：[Microsoft 官方公告](https://blogs.microsoft.com/blog/2026/10/28/introducing-the-microsoft-copilot-harness-unlocking-the-potential-of-truly-multi-model-agentic-work/)。*

**核心结论**：微软正把驱动多种 Copilot 产品的多模型编排层变成 Foundry 的托管服务，让开发者复用指令、工具、沙箱和治理等“模型之外的系统”；这能减少重复搭建，但也带来平台依赖和运行时控制权的取舍。

## Harness 负责模型本身之外的工作

模型可以推理，但完成任务还需要上下文管理、工具调用、代码执行、权限控制和智能体循环。Copilot Harness 将这些能力组合成共享执行基础，已用于 Copilot Code、GitHub Copilot 和 VS Code 等产品，并以公开预览进入 Foundry Agent Service。

## Foundry 提供的是一套托管执行组合

- 可复用 skills 将指令、脚本和资源封装成任务流程。
- 工具层支持 Foundry 与 MCP 工具，并配置认证和审批。
- 执行层支持文件与代码操作、沙箱和 bounded 子智能体委派。
- Agent 定义可进入版本控制，微软负责托管循环和沙箱，客户选择模型、知识与工具。

## 多模型支持的价值是减少重复改写编排层

微软称 Harness 支持 20 多个前沿模型和自带密钥。团队更换模型时，可以保留部分技能、工具和治理配置，而不是每次重写整个 Agent 技术栈；这也说明竞争焦点正从单一模型分数转向可复用的执行系统。

## 托管便利仍要对照锁定与控制成本

公开预览不等于正式稳定版。定义格式、托管循环和运行参数与 Foundry 深度绑定，迁移成本、可观测性、数据边界和故障排查能力都需要实际验证。是否采用，应取决于团队希望自建多少运行时，而不只是支持模型数量。
