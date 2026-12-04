<template>
  <div class="head">
    <img :src="logoImg" alt="logo" />
    <span>Vue3 admin</span>
  </div>
  <div class="line"></div>
  <el-menu active-text-color="#ffd04b" background-color="#001529" text-color="#fff" router :default-active="$route.path"
    :unique-opened="true" style="border-right: none;">
    <el-sub-menu index="1">
      <template #title>首页配置</template>
      <el-menu-item index="/layout/homeConfiguration/heroManage">英雄管理</el-menu-item>
      <el-menu-item index="/layout/homeConfiguration/echartsExample">ECharts 示例</el-menu-item>
      <el-menu-item index="" @click="baidu">百度一下啦</el-menu-item>
      <el-menu-item index="" @click="jumpNotFound">404 页面</el-menu-item>
    </el-sub-menu>
    <el-sub-menu index="2">
      <template #title>表单管理</template>
      <el-menu-item index="/layout/formManage/updatePassword">更新密码</el-menu-item>
      <el-menu-item index="/layout/formManage/personalInformation">个人信息</el-menu-item>
      <el-menu-item index="/layout/formManage/auditManagement">审核管理</el-menu-item>
    </el-sub-menu>
    <el-sub-menu index="3">
      <template #title>商品中心</template>
      <el-menu-item index="/layout/productCenter/productList">商品列表</el-menu-item>
      <el-menu-item index="/layout/productCenter/productPublish">商品发布</el-menu-item>
      <el-menu-item index="/layout/productCenter/inventoryManagement">库存管理</el-menu-item>
    </el-sub-menu>
  </el-menu>
</template>
<script setup lang="ts">
import { openExternalLink } from '@/utils'
import logoImg from '@/assets/mlogo.png'

const router = useRouter()
const baidu = () => {
  openExternalLink('https://www.baidu.com', '_blank')
}
const jumpNotFound = () => {
  router.push('/pages/homeManage/notFound')
}
const openGithub = () => {
  openExternalLink('https://github.com/dennyy666/vue-manage', '_blank')
}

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