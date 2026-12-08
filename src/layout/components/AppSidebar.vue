<template>
  <div class="head">
    <img :src="logoImg" alt="logo" />
    <span>Vue3 admin</span>
  </div>
  <div class="line"></div>
  <el-menu active-text-color="#ffd04b" background-color="#001529" text-color="#fff" router :default-active="$route.path"
    :unique-opened="true" style="border-right: none;">
    <template v-for="menu in menus" :key="menu.id">
      <el-sub-menu v-if="'children' in menu" :index="String(menu.id)">
        <template #title>{{ menu.title }}</template>
        <el-menu-item v-for="child in menu.children" :key="child.id" :index="child.path">
          {{ child.title }}
        </el-menu-item>
      </el-sub-menu>
      <el-menu-item v-else :index="menu.path">{{ menu.title }}</el-menu-item>
    </template>
  </el-menu>
</template>
<script setup lang="ts">
import logoImg from '@/assets/mlogo.png'
import { storeToRefs } from 'pinia'
import { useMenuStore } from '@/stores/menu'

// ========== 菜单状态 ==========
const menuStore = useMenuStore()
const { menus } = storeToRefs(menuStore)

// ========== 生命周期 ==========
// 组件挂载后请求菜单，已加载过会在 store 内直接复用
onMounted(() => {
  menuStore.fetchMenus().catch(() => {
    // 错误提示已由请求拦截器统一处理
  })
})
</script>
<style scoped lang="less">
.head {
  display: flex;
  align-items: center;
  height: 50px;

  img {
    width: 50px;
    height: 50px;
    margin-left: 15px;
    margin-right: 10px;
  }

  span {
    font-size: 20px;
    color: #fff;
    white-space: nowrap;
  }
}

.line {
  border-top: 1px solid hsla(0, 0%, 100%, 0.05);
  border-bottom: 1px solid rgba(0, 0, 0, 0.2);
}

:deep(.el-sub-menu__title) {
  color: rgba(255, 255, 255, 0.65);

  &:hover {
    color: #fff;
  }
}

:deep(.el-sub-menu.is-opened > .el-sub-menu__title) {
  color: #fff;
}

:deep(.el-menu-item) {
  color: rgba(255, 255, 255, 0.65);

  &:hover {
    color: #fff;
  }

  &.is-active {
    color: #fff;
    background-color: #1890ff;
  }
}

:deep(.el-sub-menu .el-menu-item) {
  color: rgba(255, 255, 255, 0.6);

  &:hover {
    color: #fff;
  }

  &.is-active {
    color: #fff;
    background-color: #1890ff;
  }
}
</style>