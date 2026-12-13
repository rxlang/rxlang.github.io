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

配色沿用 [GitHub Primer](https://primer.style/foundations/color) 色彩系统：

- **语义 token**：只用 functional token（`fgColor-*` / `bgColor-*` / `borderColor-*`）与语义角色（accent / success / done / attention），不直接引用 base 色阶。
- **token 来源**：`primer/primitives` 官方 `src/tokens/functional/color/*.json5`，dark/light 两套色值定义在 `src/styles/main.css`。
- **双主题**：Primer token + daisyUI 主题（`primer-dark` / `primer-light`）同步切换，右上角按钮切换并记忆到 localStorage。
  - dark：`#0D1117` 底 / `#F0F6FC` 字；light：`#ffffff` 底 / `#1f2328` 字
- **无障碍**：所有文字/按钮组合经 WCAG 校验，正文对比度 ≥ 4.5:1。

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
