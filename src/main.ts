import './assets/main.css'
import 'element-plus/dist/index.css'
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import { Expand, Fold, ArrowDown } from '@element-plus/icons-vue'
import { vPermission } from '@/directives/permission'

const app = createApp(App)
app.component('Expand', Expand)
app.component('Fold', Fold)
app.component('ArrowDown', ArrowDown)
app.directive('permission', vPermission)
const pinia = createPinia()
pinia.use(piniaPluginPersistedstate)
app.use(pinia)
app.use(router)
app.mount('#app')
