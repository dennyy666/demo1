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
        transition: width 300ms ease-in-out;

        &.collapsed {
            width: 0;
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