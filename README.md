# 王凯 · UE 客户端简历

线上地址：[https://wangk0221.github.io/](https://wangk0221.github.io/)

这是单页静态站，没有构建步骤。页面结构在 `index.html`，样式在 `styles.css`，目录高亮和复制邮箱在 `main.js`，背景星空连线在 `sky.js`。

## 本地预览

在仓库根目录启动任意静态服务器，例如：

```bash
python -m http.server 8000
```

如果本机没有 Python，可以用：

```bash
npx --yes serve -l 8000
```

然后打开 http://127.0.0.1:8000 。

## 改内容

正文都在 `index.html`：

- `#work` 工作经历
- `#projects` 项目
- `#skills` 技能
- `#education` 教育
- `#contact` 联系方式

`resume.pdf` 是可下载的文件简历。邮箱和电话同时出现在 `<head>` 的 JSON-LD、首屏和联系区；邮箱还写在 `mailto:` 和复制按钮的 `data-copy` 里。改联系方式时全文搜索旧值。

配色集中在 `styles.css` 的 `:root`。项目上线状态用 `.status-live`，目前是绿色。

推到 `main` 后，GitHub Pages 会更新线上页面。`.nojekyll` 用来避免 Pages 走 Jekyll 处理。

## 字体

页面使用 Noto Sans CJK SC 和 Noto Sans Mono 的子集，按 SIL Open Font License 1.1 再分发，名称改为 Kai Sans / Kai Mono。许可证在 `fonts/OFL.txt`。

子集只包含页面实际用到的字。改完 `index.html` 文案后要重新生成，否则新字会回退成系统字体。

需要 Node，以及 [noto-cjk](https://github.com/notofonts/noto-cjk) 中的 `NotoSansCJKsc-Regular.otf` 和 `NotoSansCJKsc-Bold.otf`。源字体可放在已被忽略的 `.font-src/`。

```bash
npm install --no-save subset-font
node tools/subset-fonts.js .font-src
```

常规字重覆盖全页文字。粗体只覆盖标题、`<strong>`，以及 `tools/subset-fonts.js` 里 `BOLD_CLASSES` 列出的 class。如果给新元素加了粗体，把对应 class 补进这个清单。
