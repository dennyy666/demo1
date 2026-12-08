import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import type { RouteLocationNormalizedLoaded } from 'vue-router'

// 标签页数据结构
export interface TagView {
  /** 完整路径（含 query），作为标签唯一标识 */
  fullPath: string
  /** 路径（不含 query） */
  path: string
  /** 路由名称，同时作为 keep-alive 的组件缓存名 */
  name?: string
  /** 标签标题 */
  title: string
  /** 是否禁止缓存 */
  noCache: boolean
}

export const useTagsViewStore = defineStore('tagsView', () => {
  // ========== 状态 ==========
  const visitedViews = ref<TagView[]>([]) // 已打开的标签页

  // fullPath -> 版本号。刷新标签、关闭后重新打开时递增，
  // 使 keep-alive 中同一组件的旧缓存不再命中，从而创建全新实例
  const versions = ref<Record<string, number>>({})

  // keep-alive 的 include 列表：有路由名且未被标记 noCache 的标签。
  // 注意：页面组件需通过 defineOptions({ name }) 声明与路由 name 相同的组件名，
  // include 才能匹配到组件；标签关闭后 name 会从列表中移除，缓存随之被清理
  const cachedViews = computed<string[]>(() => [
    ...new Set(
      visitedViews.value
        .filter((view) => !view.noCache && view.name)
        .map((view) => view.name as string),
    ),
  ])

  // ========== 操作 ==========
  // 读取标签当前缓存版本
  function getVersion(fullPath: string) {
    return versions.value[fullPath] ?? 0
  }

  // 递增版本号，让对应标签下次渲染时重新创建组件实例
  function bumpVersion(fullPath: string) {
    versions.value[fullPath] = getVersion(fullPath) + 1
  }

  // 记录路由为标签页
  function addView(route: RouteLocationNormalizedLoaded) {
    // 只记录布局内、且有标题的业务页面
    if (!route.matched.some((record) => record.name === 'layout')) return
    if (!route.meta?.title) return

    const fullPath = route.fullPath
    const title = String(route.meta.title)
    const exists = visitedViews.value.find((view) => view.fullPath === fullPath)

    if (exists) {
      // 同一路由重复进入，只同步标题
      exists.title = title
      return
    }

    visitedViews.value.push({
      fullPath,
      path: route.path,
      name: typeof route.name === 'string' ? route.name : undefined,
      title,
      noCache: route.meta.noCache === true,
    })
  }

  // 关闭指定标签
  function delView(view: TagView) {
    const index = visitedViews.value.findIndex((item) => item.fullPath === view.fullPath)
    if (index === -1) return

    visitedViews.value.splice(index, 1)
    // 若还有同 name 的标签在缓存中，靠版本号保证该标签重开时是新实例；
    // 若已无同 name 标签，name 会被移出 include，旧缓存自动销毁
    bumpVersion(view.fullPath)
  }

  // 关闭其它标签，只保留指定标签
  function delOthersViews(view: TagView) {
    const others = visitedViews.value.filter((item) => item.fullPath !== view.fullPath)
    visitedViews.value = [view]
    others.forEach((item) => bumpVersion(item.fullPath))
  }

  // 关闭全部标签
  function delAllViews() {
    visitedViews.value.forEach((item) => bumpVersion(item.fullPath))
    visitedViews.value = []
  }

  // 刷新指定标签：递增版本号，下次渲染强制重建组件
  function refreshView(view: TagView) {
    bumpVersion(view.fullPath)
  }

  return {
    visitedViews,
    cachedViews,
    getVersion,
    addView,
    delView,
    delOthersViews,
    delAllViews,
    refreshView,
  }
}, {
  // 刷新页面后恢复已打开的标签页（仅当前浏览器会话有效）
  persist: {
    storage: sessionStorage,
    pick: ['visitedViews'],
  },
})
