import type { Router } from 'vue-router'
import { useMenuStore } from '@/stores/menu'

// 判断目标 path 是否属于当前用户菜单：
// 菜单 path 本身或其子路径（如详情页 /xxx/detail/1）都视为有权限
function isPathInMenus(path: string, menuPaths: Set<string>) {
  for (const menuPath of menuPaths) {
    if (path === menuPath || path.startsWith(`${menuPath}/`)) return true
  }
  return false
}

export function setupRouterGuards(router: Router) {
  router.beforeEach(async (to) => {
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

    // 3. 菜单权限校验：只校验挂在 /layout 下的业务页面
    if (!to.matched.some((record) => record.name === 'layout')) {
      return true
    }

    const menuStore = useMenuStore()
    try {
      // 首次进入时菜单尚未加载，先去拉取（store 内部已做缓存与并发去重）
      await menuStore.fetchMenus()
    } catch {
      // 菜单加载失败，无法判断权限，按无权限处理
      return { name: 'forbidden', query: { redirect: to.fullPath } }
    }

    if (!isPathInMenus(to.path, menuStore.menuPaths)) {
      return { name: 'forbidden', query: { redirect: to.fullPath } }
    }

    return true
  })
}
