import type { Router } from 'vue-router'

export function setupRouterGuards(router: Router) {
  router.beforeEach((to) => {
    const isLoggedIn = Boolean(localStorage.getItem('auth_token'))

    // 1. 公开页面：直接放行（已登录用户访问登录页除外）
    if (to.meta.public) {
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
}
