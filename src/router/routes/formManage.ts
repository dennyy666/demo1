import type { RouteRecordRaw } from 'vue-router'

// 表单管理模块路由（挂在 /layout 下）
const formManageRoutes: RouteRecordRaw[] = [
  {
    path: 'formManage',
    meta: { title: '表单管理' },
    children: [
      {
        path: 'updatePassword',
        name: 'updatePassword',
        meta: { title: '更新密码' },
        component: () => import('@/views/formManage/updatePassword/UpdatePassword.vue'),
      },
      {
        path: 'personalInformation',
        name: 'personalInformation',
        meta: { title: '个人信息' },
        component: () => import('@/views/formManage/personalInformation/PersonalInformation.vue'),
      },
      {
        path: 'auditManagement',
        name: 'auditManagement',
        meta: { title: '审核管理' },
        component: () => import('@/views/formManage/auditManagement/AuditManagement.vue'),
      },
    ],
  },
]

export default formManageRoutes
