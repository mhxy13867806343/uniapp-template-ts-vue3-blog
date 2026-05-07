# 快速开始

`uniapp-template-ts-vue3` 是一套通用移动端跨端模板，主栈为 uni-app、Vite 6、Vue 3.5、TypeScript、Pinia、UnoCSS 和 Wot Design Uni。

## 克隆项目

```bash
git clone https://github.com/mhxy13867806343/uniapp-template-ts-vue3.git
cd uniapp-template-ts-vue3
pnpm install
```

如果 GitHub 访问不稳定，也可以使用 Gitee 地址：

```bash
git clone https://gitee.com/fangjiayu/uniapp-template-ts-vue3.git
```

## 本地开发

```bash
pnpm dev:h5
pnpm dev:mp-weixin
pnpm dev:mp-alipay
pnpm dev:mp-toutiao
pnpm dev:app
pnpm dev:app-harmony
```

H5 开发最适合快速验证页面、组件和交互；小程序与 App 端建议在关键流程稳定后再做真机与平台校验。

## 构建命令

```bash
pnpm build:h5
pnpm build:github
pnpm build:mp-weixin
pnpm build:mp-alipay
pnpm build:mp-toutiao
pnpm build:app
pnpm build:app-harmony
```

`pnpm build:github` 使用 `.env.github` 的 `VITE_PUBLIC_PATH=/uniapp-template-ts-vue3/`，用于发布到 GitHub Pages 的仓库子路径。

## 质量检查

```bash
pnpm typecheck
pnpm lint
```

模板已经配置 `vue-tsc`、ESLint、uni-app 自动导入类型和 Wot Design Uni API 自动导入。新增公共 hook、工具函数或页面参数时，建议先跑类型检查再提交。
