import type { RouteRecordRaw } from 'vue-router'

// 表单管理模块路由（挂在 /layout 下）
const formManageRoutes: RouteRecordRaw[] = [
  {
    path: 'form-manage',
    redirect: { name: 'updatePassword' },
    meta: { title: '表单管理' },
    children: [
      {
        path: 'update-password',
        name: 'updatePassword',
        meta: { title: '更新密码' },
        component: () => import('@/views/formManage/updatePassword/UpdatePassword.vue'),
      },
      {
        path: 'personal-information',
        name: 'personalInformation',
        meta: { title: '个人信息' },
        component: () => import('@/views/formManage/personalInformation/PersonalInformation.vue'),
      },
      {
        path: 'audit-management',
        name: 'auditManagement',
        meta: { title: '审核管理' },
        component: () => import('@/views/formManage/auditManagement/AuditManagement.vue'),
      },
      {
        path: 'user',
        name: 'user',
        meta: { title: '用户管理' },
        component: () => import('@/views/formManage/user/index.vue'),   // ← 只指向页面
      }
    ],
  },
]

export default formManageRoutes
