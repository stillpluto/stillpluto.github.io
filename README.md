# Pluto

首次在新环境使用时，在项目根目录用 Node.js 24 运行 `npm ci`。

## 本地写作预览

在 macOS 上安装 `just`（`brew install just`）后，在项目目录运行 `just` 或 `just preview`。它会启动或复用本项目的 Astro 开发服务，在默认浏览器打开含草稿的首页。运行 `just stop` 停止服务。也可直接用 `npm run dev`，打开终端显示的网址。

在 Obsidian 的 `writing` 仓库按 **⌘P**，选择 **Pluto: 启动博客预览**，即可运行同一个 `just preview` 命令。

首次配置或换设备时，运行 `just install-obsidian`，再到该仓库的「设置 → 第三方插件」中退出受限模式、启用本地插件 Pluto。在「设置 → 命令面板 → 置顶命令」里添加「启动博客预览」。更新插件后再次运行安装命令，并在 Obsidian 里重新启用插件。

## 写一篇文章

### 在 Obsidian 里快速新建

用 Obsidian 将 `src/content/writing/` 打开为仓库。按 **Control + Command + N** 在 `_preview/` 新建并打开空白草稿。文件名按创建时间生成。在笔记属性里修改 `title` 设置文章标题，正文从属性下方开始写，无需再写一级标题。

快捷键和仓库设置保存在本机。换设备后，在仓库根目录建好 `_preview/`，启用核心插件「时间戳笔记生成器」（Unique note creator），将新笔记存放位置设为 `_preview`，模板选 `_templates/文章.md`，时间格式填 `YYYYMMDD-HHmmss`，再给「创建时间戳笔记」绑定快捷键。Astro 在预览和构建时都会排除 `_templates/`。

### 手动新建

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

### 预览与定稿

- 英文文章用 `lang: en`。省略语言时默认中文。可以用 `description` 补充 RSS 摘要。
- `_preview/` 只用于本地预览，Git 会忽略该目录。其他目录中的文章省略 `draft` 或设置为 `true` 时也只在开发模式显示，但源文件可被 Git 跟踪。
- 定稿后，在 Obsidian 中把文件从 `_preview/` 移到仓库根目录，改名为 `my-note.md`，更新日期并写明 `draft: false`。地址为 `/writing/my-note/`。日期用于排序，未来日期也会进入构建。

## 检查正式版本

运行 `npm run build`，再运行 `npm run preview`。检查首页、文章和 `/rss.xml`。尚无定稿时，首页会显示空状态，RSS 没有条目。此时 Astro 可能提示没有匹配的文章文件。

站点地址设为 `https://stillpluto.dev`。本地构建输出在 `dist/`。以后启用 GitHub Pages 的 GitHub Actions 部署源后，推送到 `main` 会触发 `.github/workflows/deploy.yml`。自定义域名和 DNS 需单独配置。
