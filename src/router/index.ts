import { createRouter, createWebHashHistory } from 'vue-router'

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/login',
    },
    {
      path: '/login',
      name: 'login',
      meta: { public: true },
      component: () => import('../login/Login.vue'),
    },  
    {
      path: '/layout',
      name: 'layout',
      component: () => import('../layout/MainLayout.vue'),
      children: [
        {
          path: 'homeConfiguration/heroManage',
          name: 'heroManage',
          component: () => import('../views/homeConfiguration/heroManage/HeroManageView.vue'),
        },
        {
          path: 'homeConfiguration/echartsExample',
          name: 'echartsExample',
          component: () => import('../views/homeConfiguration/echartsExample/EchartsExample.vue'),
        },    
        {
          path: 'formManage/updatePassword',
          name: 'updatePassword',
          component: () => import('../views/formManage/updatePassword/UpdatePassword.vue'),
        },    
        {
          path: 'productCenter/productList',
          name: 'productList',
          component: () => import('../views/productCenter/productList/ProductList.vue'),
        },
        {
          path: 'productCenter/productPublish',
          name: 'productPublish',
          component: () => import('../views/productCenter/productPublish/ProductPublish.vue'),
        },
        {
          path: 'productCenter/inventoryManagement',
          name: 'inventoryManagement',
          component: () => import('../views/productCenter/inventoryManagement/InventoryManagement.vue'),
        },
      ],         
    }     
  ],
})

router.beforeEach((to) => {
  const token = localStorage.getItem('auth_token')
  const isLoggedIn = Boolean(token)
  // 1. 公开页面：直接放行
  if (to.meta.public) {
    // 唯一的例外：已登录用户访问登录页 → 送回首页
    if (to.name === 'login' && isLoggedIn) {
      return { path: '/layout' }
    }
    return true
  }

  // 2. 其余全部需要鉴权
  if (!isLoggedIn) {
    return { name: 'login', query: { redirect: to.fullPath } }
  }

  return true
})


export default router
