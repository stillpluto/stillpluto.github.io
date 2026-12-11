# Pluto

在项目根目录运行 `npm run dev`，打开终端显示的本地网址。首次在新环境使用时，先用 Node.js 24 运行 `npm ci`。

## 写一篇文章

在 `src/content/writing/_preview/` 下新建 `my-note.md`。需要组件时使用 `.mdx`。文件名建议使用小写英文和连字符。

```markdown
---
title: 文章标题
date: 2026-12-12
lang: zh-CN
draft: true
---

正文从这里开始。
```

- 英文文章用 `lang: en`。省略语言时默认中文。可以用 `description` 补充 RSS 摘要。
- `_preview/` 只用于本地预览，Git 会忽略该目录。其他目录中的文章省略 `draft` 或设置为 `true` 时也只在开发模式显示，但源文件可被 Git 跟踪。
- 定稿后，把文件移到 `src/content/writing/my-note.md`，更新日期并写明 `draft: false`。地址为 `/writing/my-note/`。日期用于排序，未来日期也会进入构建。

## 检查正式版本

运行 `npm run build`，再运行 `npm run preview`。检查首页、文章和 `/rss.xml`。尚无定稿时，首页会显示空状态，RSS 没有条目。此时 Astro 可能提示没有匹配的文章文件。

站点地址设为 `https://stillpluto.dev`。本地构建输出在 `dist/`。以后启用 GitHub Pages 的 GitHub Actions 部署源后，推送到 `main` 会触发 `.github/workflows/deploy.yml`。自定义域名和 DNS 需单独配置。
