import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

export const usePermissionStore = defineStore('permission', () => {
  // ========== 状态 ==========
  // 当前用户的按钮权限码，如 ['hero:add', 'hero:delete']，由登录接口返回
  const permissions = ref<string[]>([])

  // 权限码集合，便于快速判断
  const permissionSet = computed(() => new Set(permissions.value))

  // ========== 操作 ==========
  // 设置用户权限（登录成功后调用，会覆盖旧权限并去重）
  function setPermissions(list: string[]) {
    permissions.value = [...new Set(list)]
  }

  // 判断是否拥有指定按钮权限：
  // - 传字符串：拥有该权限码即可
  // - 传数组：拥有任意一个即可
  // - 不传：视为不做限制
  function hasPermission(code?: string | string[]): boolean {
    if (!code) return true
    const codes = Array.isArray(code) ? code : [code]
    return codes.some((item) => permissionSet.value.has(item))
  }

  // 清空权限（退出登录时调用）
  function clearPermissions() {
    permissions.value = []
  }

  return {
    permissions,
    permissionSet,
    setPermissions,
    hasPermission,
    clearPermissions,
  }
}, {
  // 持久化到 localStorage，刷新页面后按钮权限不丢失
  persist: true,
})
