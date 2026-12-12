# 在浏览器打开含草稿的本地预览。Astro 会复用本项目已运行的服务。
@preview:
    npm run --silent dev -- --background --host 127.0.0.1
    url=$(node -p "require('./.astro/dev.json').url") && open "$url"

# 停止写作预览
@stop:
    npm run --silent dev -- stop

# 安装或更新 writing 仓库的本地插件
@install-obsidian:
    mkdir -p src/content/writing/.obsidian/plugins/stillpluto-preview
    cp tools/obsidian-preview/main.js tools/obsidian-preview/manifest.json src/content/writing/.obsidian/plugins/stillpluto-preview/
