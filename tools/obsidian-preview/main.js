const { Plugin, Notice } = require('obsidian');
const { execFile } = require('node:child_process');
const path = require('node:path');

module.exports = class BlogPreview extends Plugin {
  onload() {
    this.addCommand({
      id: 'open',
      name: '启动博客预览',
      callback: () => this.openPreview(),
    });
  }

  openPreview() {
    if (this.starting) return;
    this.starting = true;
    const root = path.resolve(this.app.vault.adapter.getBasePath(), '../../..');
    // 从 Finder 启动时，Obsidian 的 PATH 可能缺少 Homebrew。
    const env = {
      ...process.env,
      PATH: `/opt/homebrew/bin:/usr/local/bin:${process.env.PATH}`,
    };
    const notice = new Notice('正在打开博客预览…', 0);
    const args = ['--justfile', 'justfile', 'preview'];
    execFile('just', args, { cwd: root, env }, (error, stdout, stderr) => {
      this.starting = false;
      notice.hide();
      if (error) {
        const reason = error.code === 'ENOENT'
          ? '找不到 just，请检查 Homebrew 安装。'
          : stderr.trim() || stdout.trim() || error.message;
        new Notice(`博客预览启动失败：${reason}`, 10000);
      }
    });
  }
};
