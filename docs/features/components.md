# 组件与样式

模板使用 Wot Design Uni 作为组件基础，并配合 easycom 和自动导入降低页面书写成本。

## Wot Design Uni

`src/pages/components` 提供组件中心，按分类展示组件，并能进入详情页查看示例。`src/pages.json` 中的 easycom 配置会自动解析 `wd-*` 组件：

```json
{
  "easycom": {
    "autoscan": true,
    "custom": {
      "^wd-(.*)": "wot-design-uni/components/wd-$1/wd-$1.vue"
    }
  }
}
```

## 自动导入

`vite.config.ts` 已配置 `unplugin-auto-import`，覆盖：

- Vue API：`ref`、`reactive`、`computed`、`watch` 等。
- Pinia：`defineStore`、`storeToRefs`。
- uni-app 生命周期：`onLoad`、`onShow`、`onReady` 等。
- Wot Design Uni API：`useToast`、`useMessage`、`useNotify` 等。

自动导入类型输出到 `src/types/auto-imports.d.ts`，便于 TypeScript 和编辑器识别。

## UnoCSS 与全局样式

模板使用 UnoCSS 处理原子化样式，`src/styles/index.scss` 与 `src/uni.scss` 负责全局基础样式和 uni-app 样式变量。页面级样式建议贴近业务组件本身，跨页面复用的规则再沉淀到公共样式或组件中。
