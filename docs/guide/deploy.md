# 发布部署

主应用和博客站都按 GitHub Pages 子路径部署，需要分别处理 `base` 或 `publicPath`。

## 主应用

主应用仓库：

- GitHub：https://github.com/mhxy13867806343/uniapp-template-ts-vue3
- Gitee：https://gitee.com/fangjiayu/uniapp-template-ts-vue3
- 在线地址：https://mhxy13867806343.github.io/uniapp-template-ts-vue3/#/

构建 GitHub Pages 版本：

```bash
pnpm build:github
```

该命令读取 `.env.github`，核心配置为：

```dotenv
VITE_PUBLIC_PATH=/uniapp-template-ts-vue3/
```

## 博客站

当前 VitePress 站点仓库：

```text
https://github.com/mhxy13867806343/uniapp-template-ts-vue3-blog.git
```

博客的 VitePress 配置使用：

```ts
base: '/uniapp-template-ts-vue3-blog/'
```

推送到 `main` 后，`.github/workflows/deploy.yml` 会构建 `docs/.vitepress/dist` 并发布到 GitHub Pages。

## 本地预览博客

```bash
pnpm docs:build
pnpm docs:preview
```

预览构建产物可以提前发现资源路径、导航链接和静态资源引用问题。
