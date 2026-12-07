import type { Directive } from 'vue'
import { usePermissionStore } from '@/stores/permission'

/**
 * 按钮级权限指令：没有权限时直接移除元素
 *
 * 用法：
 *   v-permission="'hero:add'"
 *   v-permission="['hero:edit', 'hero:delete']"  // 拥有任意一个即可
 *
 * 注意：这是前端展示层控制，接口仍需后端做权限校验。
 */
export const vPermission: Directive<HTMLElement, string | string[]> = {
  mounted(el, binding) {
    const permissionStore = usePermissionStore()
    if (!permissionStore.hasPermission(binding.value)) {
      el.parentNode?.removeChild(el)
    }
  },
}
