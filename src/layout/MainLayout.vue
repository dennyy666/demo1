<template>
    <div class="pags-contain">
        <aside class="sidebar" :class="{ collapsed: appStore.isCollapsed }">
            <AppSidebar />
        </aside>

        <div class="content-box">
            <AppHeader />
            <TagsView />
            <AppMain />
        </div>
    </div>

</template>
<script setup lang="ts">
import AppSidebar from '@/layout/components/AppSidebar.vue'
import AppHeader from '@/layout/components/AppHeader.vue'
import TagsView from './components/TagsView.vue'
import AppMain from './components/AppMain.vue'
import { useAppStore } from '@/stores/app'

const appStore = useAppStore()
</script>
<style scoped lang="less">
.pags-contain {
    height: 100vh;
    display: flex;
    background-color: #eeeeee;

    .sidebar {
        width: 220px;
        flex-shrink: 0;
        background-color: #001529;
        overflow: hidden;
        display: flex;
        flex-direction: column;
        transition: width 300ms ease-in-out;

        &.collapsed {
            width: 0;
        }

        // 头部固定，菜单区域占满剩余高度并可纵向滚动
        :deep(.head),
        :deep(.line) {
            flex-shrink: 0;
        }

        :deep(.el-menu) {
            flex: 1;
            min-height: 0;
            overflow-y: auto;
            overflow-x: hidden;
            // Firefox
            scrollbar-width: thin;
            scrollbar-color: rgba(255, 255, 255, 0.2) transparent;

            // Chrome / Edge / Safari
            &::-webkit-scrollbar {
                width: 6px;
            }

            &::-webkit-scrollbar-track {
                background: transparent;
            }

            &::-webkit-scrollbar-thumb {
                background-color: rgba(255, 255, 255, 0.2);
                border-radius: 3px;

                &:hover {
                    background-color: rgba(255, 255, 255, 0.35);
                }
            }
        }
    }

    .content-box {
        display: flex;
        flex-direction: column;
        flex: 1;
        min-width: 0;
    }
}
</style>