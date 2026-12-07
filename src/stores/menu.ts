import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { http } from '@/utils/request'

// ========== 类型定义 ==========
// 页面菜单项：path 为跳转路径
export interface MenuPage {
  id: number
  title: string
  type: 'page'
  path: string
}

// 分组菜单项：children 为子菜单
export interface MenuGroup {
  id: number
  title: string
  children: MenuPage[]
}

export type MenuItem = MenuPage | MenuGroup

export const useMenuStore = defineStore('menu', () => {
  // ========== 状态 ==========
  const menus = ref<MenuItem[]>([]) // 菜单数据
  const loaded = ref(false) // 是否已成功加载过
  let pending: Promise<void> | null = null // 进行中的请求，用于避免并发重复请求

  // 当前用户菜单中所有页面的 path 集合，用于路由权限校验
  const menuPaths = computed<Set<string>>(() => {
    const paths = new Set<string>()
    const collect = (items: MenuItem[]) => {
      for (const item of items) {
        if ('children' in item) collect(item.children)
        else paths.add(item.path)
      }
    }
    collect(menus.value)
    return paths
  })

  // ========== 操作 ==========
  // 获取菜单：已加载过则直接复用，force 为 true 时强制刷新
  function fetchMenus(force = false): Promise<void> {
    if (loaded.value && !force) return Promise.resolve()
    if (pending) return pending

    pending = http
      .get('static/menu.json', { name: 'dennyy666' })
      .then((res: any) => {
        menus.value = Array.isArray(res) ? (res as MenuItem[]) : []
        loaded.value = true
      })
      .finally(() => {
        pending = null
      })

    return pending
  }

  // 清空菜单（如退出登录、切换角色时调用）
  function clearMenus() {
    menus.value = []
    loaded.value = false
    pending = null
  }

  return {
    menus,
    loaded,
    menuPaths,
    fetchMenus,
    clearMenus,
  }
})
