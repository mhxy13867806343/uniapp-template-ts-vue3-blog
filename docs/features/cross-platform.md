# 跨端能力

模板当前覆盖 H5、微信小程序、支付宝小程序、抖音小程序、App 和鸿蒙 App 的开发与构建命令。

## 环境文件

项目提供多套环境文件：

- `.env.development`
- `.env.test`
- `.env.production`
- `.env.github`

本地私有配置建议放到 `.env.local` 或 `.env.*.local`，避免把密钥、测试地址或个人配置提交到仓库。

## 平台脚本

| 平台 | 开发 | 构建 |
| --- | --- | --- |
| H5 | `pnpm dev:h5` | `pnpm build:h5` |
| GitHub Pages H5 | - | `pnpm build:github` |
| 微信小程序 | `pnpm dev:mp-weixin` | `pnpm build:mp-weixin` |
| 支付宝小程序 | `pnpm dev:mp-alipay` | `pnpm build:mp-alipay` |
| 抖音小程序 | `pnpm dev:mp-toutiao` | `pnpm build:mp-toutiao` |
| App | `pnpm dev:app` | `pnpm build:app` |
| 鸿蒙 App | `pnpm dev:app-harmony` | `pnpm build:app-harmony` |

## 维护建议

跨端模板最容易失控的地方通常是平台差异。新增能力时可以优先在 H5 完成页面体验，再把平台能力收敛到 `hooks`、`utils` 或插件入口中，避免页面里散落大量平台判断。
