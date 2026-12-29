# 离开 GitHub：Alex Chan 用静态站点生成器发布自己的代码仓库

- 分类：博客
- 作者/机构：Alex Chan
- 发布日期：2026-12-26
- 收录日期：2026-12-29
- 原文链接：https://alexwlchan.net/2026/static-git/
- 配图：![Alex Chan 自托管静态仓库页面截图](images/alex-chan-static-git-publishing.webp)
- 图片来源：原文截图

## 核心结论

Alex Chan 把个人代码迁出 GitHub，改用自写的静态站点生成器发布在自己域名上。理由很直接：减少对美国科技公司的依赖、不满 GitHub 的政治与 AI 生成代码对可靠性的冲击、个人项目用不上协作功能——“代码和文字一样，应发在自己域名”。

## 自写生成器：裸仓库到静态页面

受 Stagit 启发，他用 pygit2 读取本地裸仓库（放在 Mac mini 硬盘上，Backblaze 备份，经 Tailscale 加 SSH 访问），渲染出 README、完整提交历史（单页无分页，10000 个 commits 仍小而快）、单个 commit 的 diff、用 `<details>` 折叠的文件树和 CHANGELOG，再由 Caddy 静态服务。连 `.git` 目录一起发布，靠 Git 的 dumb protocol 支持只读 clone，全程零 JS、零第三方依赖。

## 用 hook 替代 Actions，用邮件收 patch

CI 也被简化：post-receive hook 运行 `scripts/run_{name}_tests.sh` 替代 GitHub Actions，失败时在终端通知。外部贡献改走邮件 patch——他直言“许多 GitHub 项目正被 AI slop PR 淹没，很高兴提前离开”。对比之下，GitLab/Codeberg 只是换一个依赖，Gitea/GitWeb 则要在公网多开一个服务、安全面更大；静态发布把攻击面压到了最低。

## 意外收益：工作与个人的边界

一个意外收益是边界感：个人设备上移除 GitHub 后，与工作组织的账号和仓库彻底分开，不再有误操作或混淆的空间。这套方案的前提也很清楚——它只适合不需要协作的个人项目；一旦需要 issue、PR 评审和多人权限，静态页面就无能为力。

## 值得带走的判断

这不是“GitHub 已死”的宣言，而是一次把发布权收回自己域名的工程实践：代码托管的核心需求（阅读、clone、历史）用静态文件就能满足，协作平台的其余部分对个人项目是负担。对被 AI slop PR 困扰的维护者，邮件 patch 加静态发布提供了一条退路。
