import 'axios'
import 'vue-router'

declare module 'vue-router' {
  interface RouteMeta {
    /** 页面/菜单标题 */
    title?: string
    /** 公开页面：无需登录 */
    public?: boolean
    /** 不在菜单中展示 */
    hidden?: boolean
    /** 菜单图标（预留） */
    icon?: string
    /** 是否禁止 keep-alive 缓存 */
    noCache?: boolean
  }
}

declare module 'axios' {
  export interface InternalAxiosRequestConfig {
    /**
     * 是否显示全局 Loading，默认为 true
     */
    showLoading?: boolean
  }
}

