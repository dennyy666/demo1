import { ref } from 'vue'
import { defineStore } from 'pinia'

// 应用级 UI 状态（与用户业务数据无关）
export const useAppStore = defineStore('app', () => {
  // 侧边栏是否折叠
  const isCollapsed = ref<boolean>(false)

  function toggleCollapse() {
    isCollapsed.value = !isCollapsed.value
  }

  return {
    isCollapsed,
    toggleCollapse,
  }
}, {
  // 持久化到 localStorage，刷新后保持折叠状态
  persist: true,
})
