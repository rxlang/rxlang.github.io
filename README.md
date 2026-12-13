# rxlang.github.io

x-lang 语言官网：<https://rxlang.github.io>

单页静态站点，无构建步骤——直接改 `index.html` 即可。由 GitHub Pages 从 `main` 分支根目录下自动发布。

## 色彩系统

配色采用 [GitHub Primer](https://primer.style/foundations/color) 色彩系统，与 GitHub 生态视觉语言统一：

- **语义 token**：只用 functional token（`fgColor-*` / `bgColor-*` / `borderColor-*`）与语义角色（accent / success / done / attention），不直接使用 base 色阶值。
- **token 来源**：`primer/primitives` 官方仓库 `src/tokens/functional/color/*.json5`，已按 dark/light 两套主题解析为具体色值写入 `index.html` 的 `:root` 与 `[data-color-mode="light"]`。
- **主题切换**：根元素 `data-color-mode`（dark 默认 / light），右上角按钮切换并记忆到 localStorage——对齐 Primer 的 `data-color-mode` 机制。
  - dark：`bgColor-default` `#0D1117`、`fgColor-default` `#F0F6FC`
  - light：`bgColor-default` `#ffffff`、`fgColor-default` `#1f2328`
- **无障碍**：所有文字/按钮组合经 WCAG 校验，正文对比度 ≥ 4.5:1；emphasis 背景一律配 `fgColor-onEmphasis`（遵循 Primer 规范）。

## 本地预览

```bash
python3 -m http.server 8000
# 浏览器打开 http://localhost:8000
```

## 结构

- `index.html` — 整站（内联 CSS/JS，含 Hero / 特性 / 快速开始 / 下载 / 生态）
- `assets/logo*.png` — 来自 [rxlang/rxlang](https://github.com/rxlang/rxlang) 的组织 logo

## 自定义域名

在仓库根目录放一个 `CNAME` 文件，内容为域名（如 `x-lang.dev`），并在 DNS 侧把该域名的 A 记录指向 GitHub Pages IP：

```
185.199.108.153
185.199.109.153
185.199.110.153
185.199.111.153
```

随后在仓库 Settings → Pages → Custom domain 里填同一域名并启用 HTTPS。
