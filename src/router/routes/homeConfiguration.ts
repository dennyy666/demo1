import type { RouteRecordRaw } from 'vue-router'

// 首页配置模块路由（挂在 /layout 下）
const homeConfigurationRoutes: RouteRecordRaw[] = [
  {
    path: 'homeConfiguration/heroManage',
    name: 'heroManage',
    meta: { title: '英雄管理' },
    component: () => import('@/views/homeConfiguration/heroManage/HeroManageView.vue'),
  },
  {
    path: 'homeConfiguration/echartsExample',
    name: 'echartsExample',
    meta: { title: 'ECharts 示例' },
    component: () => import('@/views/homeConfiguration/echartsExample/EchartsExample.vue'),
  },
]

export default homeConfigurationRoutes
