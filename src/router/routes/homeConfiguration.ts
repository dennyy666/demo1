import type { RouteRecordRaw } from 'vue-router'

// 首页配置模块路由（挂在 /layout 下）
const homeConfigurationRoutes: RouteRecordRaw[] = [
  {
    path: 'home-configuration',
    redirect: { name: 'heroManage' },
    meta: { title: '首页配置' },
    children: [
      {
        path: 'hero-manage',
        name: 'heroManageGroup',
        meta: { title: '英雄管理' },
        children: [
          {
            path: '',
            name: 'heroManage',
            component: () => import('@/views/homeConfiguration/heroManage/HeroManageView.vue'),
          },
          {
            // 详情页路由，id 为英雄数据 ID
            path: 'detail/:id',
            name: 'heroManageDetail',
            meta: { title: '英雄详情' },
            component: () => import('@/views/homeConfiguration/heroManage/HeroDetailView.vue'),
          },
        ],
      },
      {
        path: 'warrior-manage',
        name: 'warriorManage',
        meta: { title: '战士管理' },
        component: () => import('@/views/homeConfiguration/warriorManage/WarriorManageView.vue'),
      },
      {
        path: 'echarts-example',
        name: 'echartsExample',
        meta: { title: 'ECharts 示例' },
        component: () => import('@/views/homeConfiguration/echartsExample/EchartsExample.vue'),
      },
      {
        path: 'slider-verify',
        name: 'sliderVerify',
        meta: { title: '滑块验证' },
        component: () => import('@/views/homeConfiguration/sliderVerify/SliderVerify.vue'),
      },      
    ],
  },
]

export default homeConfigurationRoutes
