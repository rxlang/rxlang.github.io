# rxlang.github.io

x-lang 语言官网：<https://rxlang.github.io>

用 **Vue 3 + Vite** 构建的多页静态站点，包含三个页面：

| 页面 | 地址 | 内容 |
|------|------|------|
| 首页 | `/` | Hero / 特性 / 快速开始 / 下载 / 生态 |
| 文档 | `/docs/` | x-lang 全部 27 篇文档（目录树 + 搜索 + 代码高亮 + hash 深链） |
| 常见问题 | `/fqa/` | 18 条分类问答手风琴 |

## 技术栈

- **Vue 3** + **Vite 6**（多页构建，产出对应子路径的静态文件，无需 SPA 404 技巧）
- **Tailwind CSS 3** + **daisyUI 4**（组件与布局）
- **Boxicons**（SVG 图标库）
- **markdown-it** + **highlight.js**（文档渲染与代码高亮）

## 色彩系统

暗色技术主题，近黑基底配冷色结构色与高辨识度信号色：

- **语义 token**：统一通过 `fgColor-*` / `bgColor-*` / `borderColor-*` 与语义角色（accent / success / done / attention）引用，dark/light 两套色值定义在 `src/styles/main.css`。
- **基调**：dark `#05070B` 底 / `#EAF0F6` 字；青色 `#22D3EE` 作为结构强调，酸绿 `#B6F34A` 作为数据与信号色，靛蓝仅用于低强度景深；light `#F6F8FA` 底 / `#0F172A` 字。
- **双主题**：CSS token 与 daisyUI 主题（`primer-dark` / `primer-light`）同步切换，右上角按钮切换并记忆到 localStorage。

## 本地开发

```bash
npm ci            # 安装依赖
npm run dev       # 开发服务器（Vite HMR）
npm run build     # 构建到 dist/
npm run preview   # 预览构建产物
```

## 结构

```
index.html / docs/index.html / fqa/index.html   # 三个 Vite 入口
src/
  App.vue / Docs.vue / Fqa.vue                  # 三个页面组件
  components/                                    # 共享导航/页脚/主题按钮
  composables/useTheme.js                        # 主题切换逻辑
  content/docs/                                  # 从 x-lang/docs 同步的 markdown
  styles/main.css                                # Primer token + Tailwind + markdown 样式
public/assets/                                   # 组织 logo（来自 rxlang/rxlang）
.github/workflows/deploy.yml                     # 构建并部署到 GitHub Pages
```

> **文档同步**：`src/content/docs/` 是 `rxlang/x-lang` 仓库 `docs/` 的副本。上游文档更新后，重新复制对应 markdown 即可。

## 部署

推送到 `main` 会触发 [deploy.yml](.github/workflows/deploy.yml)：`npm ci` → `npm run build` → 用官方 `upload-pages-artifact` + `deploy-pages` 发布 `dist/`。Pages 源设为 **GitHub Actions**。

## 自定义域名

在仓库根目录放 `CNAME` 文件（内容为域名，如 `x-lang.dev`），并在 DNS 把 A 记录指向：

```
185.199.108.153 / 185.199.109.153 / 185.199.110.153 / 185.199.111.153
```

随后在 Settings → Pages → Custom domain 填同一域名并启用 HTTPS。
