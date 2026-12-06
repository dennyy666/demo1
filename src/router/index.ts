import { createRouter, createWebHashHistory, type RouteRecordRaw } from 'vue-router'
import { constantRoutes } from './routes/constant'
import homeConfigurationRoutes from './routes/homeConfiguration'
import formManageRoutes from './routes/formManage'
import productCenterRoutes from './routes/productCenter'
import { setupRouterGuards } from './guards'

// 业务模块路由：统一挂在 /layout 下
const layoutChildren: RouteRecordRaw[] = [
  ...homeConfigurationRoutes,
  ...formManageRoutes,
  ...productCenterRoutes,
]

const routes: RouteRecordRaw[] = [
  ...constantRoutes,
  {
    path: '/layout',
    name: 'layout',
    redirect: '/layout/home-configuration/hero-manage',
    component: () => import('@/layout/MainLayout.vue'),
    children: layoutChildren,
  },
]

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes,
})

setupRouterGuards(router)

export default router
