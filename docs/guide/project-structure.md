# 目录结构

项目主体集中在 `src` 下，目录划分偏向可复用的移动端业务模板。

```text
src
├── components        # 通用组件，例如 PageShell、自定义 Tabbar
├── hooks             # 组合式业务 Hook
├── locales           # 多语言文案
├── pages             # 页面与业务示例
├── plugins           # 应用插件安装入口
├── static            # 静态资源
├── store             # Pinia 状态
├── styles            # 全局样式
├── types             # 类型声明与自动导入声明
└── utils             # 工具函数、路由与组件数据
```

## 页面组织

主 Tab 包含首页、我的、组件、示例和其他五个入口。业务页面按领域继续拆分：

- `pages/auth`：登录与注册模板。
- `pages/components`：Wot Design Uni 组件展示入口与详情页。
- `pages/examples`：动态表单、音乐播放器、影视检索、瀑布流、订阅支付、评论等示例。
- `pages/framework`：插件体系、样式规范、多语言和 HBX 模板说明。

## 公共能力

- `hooks/requests.ts`：请求相关组合逻辑。
- `hooks/pagination.ts`：页码分页和步长分页。
- `hooks/useBackRefresh.ts`：返回上一页后的刷新控制。
- `utils/format.ts`：时间、数字、脱敏、文件大小和百分比格式化。
- `utils/validate.ts`：常用业务校验。
- `utils/cache.ts`：缓存封装。
- `utils/router.ts`：页面跳转辅助。

这套结构的目标是让新页面可以从已有页面、hook 和工具函数中拼装出来，减少从零组织移动端基础能力的时间。
