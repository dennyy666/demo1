<template>
    <main class="app-main">
        <div class="card">
            <router-view v-slot="{ Component, route }">
                <keep-alive :include="tagsStore.cachedViews" :max="20">
                    <component v-if="Component" :is="Component" :key="viewKey(route.fullPath)" />
                </keep-alive>
            </router-view>
        </div>
    </main>
</template>

<script setup lang="ts">
import { useTagsViewStore } from '@/stores/tagsView'

const tagsStore = useTagsViewStore()

// 缓存 key = 完整路径 + 版本号：
// - 带不同参数的同一页面（如详情页）各自拥有独立缓存
// - 刷新标签 / 关闭后重开时版本号变化，强制创建新实例
const viewKey = (fullPath: string) => `${fullPath}#${tagsStore.getVersion(fullPath)}`
</script>

<style scoped lang="less">
.app-main {
    flex: 1;
    min-height: 0;
    overflow: auto;
    padding: 10px;

    .card {
        width: 100%;
        min-height: 100%;
        border-radius: 4px;
        border: 1px solid #ebeef5;
        background-color: #fff;
        overflow: hidden;
        color: #303133;
    }
}
</style>
