# Shane's Blog

[访问博客](https://shaneworld.github.io/) · 基于 [Astro Theme Pure](https://github.com/cworld1/astro-theme-pure) 4.1.6

使用 Node.js 24 和 Bun。首次运行 `bun install --frozen-lockfile`，然后用 `bun run dev` 本地预览。

在 `src/content/blog/` 新建 Markdown 文件，文件名对应文章网址。示例头部如下。

```yaml
---
title: 我的文章
description: 一句话简介
publishDate: 2026-12-15
tags: [笔记]
draft: true
---
```

正文写在第二条分隔线后。发布时把 draft 改为 false。仓库公开，推送的草稿源码也会公开。

运行 `bun run build` 检查并构建。推送到 main 后，GitHub Actions 自动部署到 GitHub Pages。
