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
      },
      {
        path: 'form1',
        name: 'form1',
        meta: { title: '表单1' },
        component: () => import('@/views/formManage/forms/form1.vue'),
      },
      {
        path: 'form2',
        name: 'form2',
        meta: { title: '表单2' },
        component: () => import('@/views/formManage/forms/form2.vue'),
      },
      {
        path: 'form3',
        name: 'form3',
        meta: { title: '表单3' },
        component: () => import('@/views/formManage/forms/form3.vue'),
      },
      {
        path: 'form4',
        name: 'form4',
        meta: { title: '表单4' },
        component: () => import('@/views/formManage/forms/form4.vue'),
      },
      {
        path: 'form5',
        name: 'form5',
        meta: { title: '表单5' },
        component: () => import('@/views/formManage/forms/form5.vue'),
      }
    ],
  },
]

export default formManageRoutes
