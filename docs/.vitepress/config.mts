import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'uniapp-template-ts-vue3',
  description: 'uni-app + Vue 3 + TypeScript 跨端应用模板博客',
  base: '/uniapp-template-ts-vue3-blog/',
  cleanUrls: true,
  head: [
    ['meta', { name: 'theme-color', content: '#16a085' }],
    ['meta', { property: 'og:title', content: 'uniapp-template-ts-vue3 Blog' }],
    ['meta', { property: 'og:description', content: '记录 uni-app 跨端模板的架构、示例和发布实践。' }]
  ],
  themeConfig: {
    logo: '/logo.svg',
    nav: [
      { text: '首页', link: '/' },
      { text: '快速开始', link: '/guide/getting-started' },
      { text: '功能地图', link: '/features/overview' },
      { text: '随笔', link: '/posts/template-story' }
    ],
    sidebar: [
      {
        text: '指南',
        items: [
          { text: '快速开始', link: '/guide/getting-started' },
          { text: '目录结构', link: '/guide/project-structure' },
          { text: '发布部署', link: '/guide/deploy' }
        ]
      },
      {
        text: '功能地图',
        items: [
          { text: '项目概览', link: '/features/overview' },
          { text: '跨端能力', link: '/features/cross-platform' },
          { text: '组件与样式', link: '/features/components' },
          { text: '示例中心', link: '/features/examples' }
        ]
      },
      {
        text: '随笔',
        items: [
          { text: '模板为什么这样设计', link: '/posts/template-story' },
          { text: '开发维护札记', link: '/posts/dev-notes' }
        ]
      }
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/mhxy13867806343/uniapp-template-ts-vue3' }
    ],
    footer: {
      message: 'Released under the MIT License.',
      copyright: 'Copyright © 2026 uniapp-template-ts-vue3'
    },
    outline: {
      label: '本页目录',
      level: [2, 3]
    },
    search: {
      provider: 'local'
    },
    docFooter: {
      prev: '上一页',
      next: '下一页'
    },
    lastUpdated: {
      text: '最后更新',
      formatOptions: {
        dateStyle: 'medium',
        timeStyle: 'short'
      }
    },
    editLink: {
      pattern: 'https://github.com/mhxy13867806343/uniapp-template-ts-vue3-blog/edit/main/docs/:path',
      text: '在 GitHub 上编辑此页'
    }
  },
  lastUpdated: true
})
