import type { RouteRecordRaw } from 'vue-router'

// 表单管理模块路由（挂在 /layout 下）
const formManageRoutes: RouteRecordRaw[] = [
  {
    path: 'formManage/updatePassword',
    name: 'updatePassword',
    meta: { title: '更新密码' },
    component: () => import('@/views/formManage/updatePassword/UpdatePassword.vue'),
  },
]

export default formManageRoutes
