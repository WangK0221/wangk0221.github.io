# 王凯 · UE5 客户端开发

[在线简历](https://wangk0221.github.io/) · [下载 PDF](resume.pdf) · [个人作品《长夜之誓》](https://github.com/WangK0221/Aegis)

我的个人简历网站，展示 Unreal Engine 客户端开发经历，主要方向是 C++ Gameplay、游戏 AI 与多人对战。网站采用原生 HTML、CSS 和 JavaScript，通过 GitHub Pages 发布。

## 代表项目

| 项目 | 开发内容 |
| --- | --- |
| [麦琪的花园](https://wangk0221.github.io/#magi) | 基于 HTN 与行为树的 NPC 决策、工作日程和营地玩法 |
| [代号：Nexus](https://wangk0221.github.io/#nexus) | MOBA 战场 AI、防御塔与水晶保护机制、GAS 技能系统、专用服务器对局接入 |
| [卡库远古封印](https://wangk0221.github.io/#kaku) | 机关解谜、表驱动技能与 Buff、Steam 和 WeGame 成就接入 |
| [Aegis · 长夜之誓](https://github.com/WangK0221/Aegis) | 个人塔防作品，包含建造队列、墙顶选址、动态难度与对局结算 |

## 本地预览

在仓库根目录运行以下命令，打开 [本地页面](http://127.0.0.1:8000/)。静态页面无需构建。

```bash
python -m http.server 8000 --bind 127.0.0.1
```

## 文件与维护

- [index.html](index.html) 包含简历正文与页面元数据，[resume.pdf](resume.pdf) 是独立维护的下载版。
- [styles.css](styles.css) 定义响应式布局与打印样式。[main.js](main.js) 处理目录高亮、滚动动效和邮箱复制，[sky.js](sky.js) 绘制星空背景。
- 提交到 `main` 后，GitHub Pages 自动更新站点。

<details>
<summary>更新中文字体子集</summary>

页面使用 Noto Sans CJK SC 和 Noto Sans Mono 的子集，分别命名为 Kai Sans 和 Kai Mono。字体遵循 [SIL Open Font License 1.1](fonts/OFL.txt)。

修改页面文字后，将 [Noto Sans CJK SC](https://github.com/notofonts/noto-cjk/tree/main/Sans/OTF/SimplifiedChinese) 的 `NotoSansCJKsc-Regular.otf` 和 `NotoSansCJKsc-Bold.otf` 放入 `.font-src/`，使用 Node.js 运行以下命令。

```bash
npm install --no-save --package-lock=false subset-font
node tools/subset-fonts.js .font-src
```

新增粗体样式时，检查[字体脚本](tools/subset-fonts.js)中的 `BOLD_CLASSES` 是否覆盖对应类名。

</details>
