import type { RouteRecordRaw } from 'vue-router'

// 与业务无关的常量路由
export const constantRoutes: RouteRecordRaw[] = [
  {
    path: '/',
    redirect: '/login',
  },
  {
    path: '/login',
    name: 'login',
    meta: { public: true, title: '登录' },
    component: () => import('@/system/Login.vue'),
  },
  {
    path: '/403',
    name: 'forbidden',
    meta: { public: true, hidden: true, title: '403' },
    component: () => import('@/system/Forbidden.vue'),
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'notFound',
    meta: { hidden: true, title: '404' },
    component: () => import('@/system/NotFound.vue'),
  },
]
