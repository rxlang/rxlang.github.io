# rxlang.github.io

x-lang 语言官网：<https://rxlang.github.io>

单页静态站点，无构建步骤——直接改 `index.html` 即可。由 GitHub Pages 从 `main` 分支根目录下自动发布。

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
