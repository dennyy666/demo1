<template>
    <div class="tags-view">
        <div ref="scrollRef" class="tags-scroll" @scroll="closeMenu">
            <div v-for="tag in visitedViews" :key="tag.fullPath" class="tag-item"
                :class="{ 'is-active': isActive(tag) }" @click="clickTag(tag)" @auxclick.middle.prevent="closeTag(tag)"
                @contextmenu.prevent="openMenu(tag, $event)">
                <span class="tag-title">{{ tag.title }}</span>
                <el-icon class="tag-close" @click.stop="closeTag(tag)">
                    <Close />
                </el-icon>
            </div>
        </div>

        <!-- 右键菜单 -->
        <ul v-show="menuVisible" class="context-menu" :style="{ left: `${menuLeft}px`, top: `${menuTop}px` }">
            <li @click="handleCommand('refresh')">刷新</li>
            <li @click="handleCommand('close')">关闭</li>
            <li @click="handleCommand('closeOthers')">关闭其他</li>
            <li @click="handleCommand('closeAll')">关闭全部</li>
        </ul>
    </div>
</template>

<script setup lang="ts">
import { Close } from '@element-plus/icons-vue'
import { storeToRefs } from 'pinia'
import { useTagsViewStore, type TagView } from '@/stores/tagsView'

const route = useRoute()
const router = useRouter()
const tagsStore = useTagsViewStore()
const { visitedViews } = storeToRefs(tagsStore)

const scrollRef = ref<HTMLElement | null>(null)

const isActive = (tag: TagView) => route.fullPath === tag.fullPath

// ========== 标签操作 ==========
const clickTag = (tag: TagView) => {
    closeMenu()
    if (!isActive(tag)) {
        router.push(tag.fullPath)
    }
}

// 关闭标签：若关闭的是当前页，优先跳到右邻标签，没有则跳左邻，都没有则回默认页
const closeTag = async (tag: TagView) => {
    closeMenu()
    const index = visitedViews.value.findIndex((item) => item.fullPath === tag.fullPath)
    if (index === -1) return

    const active = isActive(tag)
    const next = visitedViews.value[index + 1] ?? visitedViews.value[index - 1]

    tagsStore.delView(tag)

    if (!active) return
    if (next) {
        router.push(next.fullPath)
    } else {
        // 最后一条标签：回到布局默认页（会重定向到默认子页）
        await router.push({ path: '/layout' })
        tagsStore.addView(router.currentRoute.value)
    }
}

const closeOthers = (tag: TagView) => {
    closeMenu()
    tagsStore.delOthersViews(tag)
    if (!isActive(tag)) {
        router.push(tag.fullPath)
    }
}

const closeAll = async () => {
    closeMenu()
    tagsStore.delAllViews()
    await router.push({ path: '/layout' })
    // 路由可能因重定向而未变化（例如已经在默认页），兜底补上当前标签
    tagsStore.addView(router.currentRoute.value)
}

// ========== 右键菜单 ==========
const menuVisible = ref(false)
const menuLeft = ref(0)
const menuTop = ref(0)
const selectedTag = ref<TagView | null>(null)

const openMenu = (tag: TagView, event: MouseEvent) => {
    selectedTag.value = tag
    // 简单防溢出：菜单宽约 110px、高约 160px
    menuLeft.value = Math.min(event.clientX, window.innerWidth - 110)
    menuTop.value = Math.min(event.clientY, window.innerHeight - 160)
    menuVisible.value = true
}

const closeMenu = () => {
    menuVisible.value = false
}

type MenuCommand = 'refresh' | 'close' | 'closeOthers' | 'closeAll'

const handleCommand = (command: MenuCommand) => {
    const tag = selectedTag.value
    if (!tag) return

    switch (command) {
        case 'refresh':
            closeMenu()
            tagsStore.refreshView(tag)
            break
        case 'close':
            closeTag(tag)
            break
        case 'closeOthers':
            closeOthers(tag)
            break
        case 'closeAll':
            closeAll()
            break
    }
}

// ========== 其它 ==========
// 激活标签滚动到可视区域
const scrollToActive = () => {
    const container = scrollRef.value
    const active = container?.querySelector<HTMLElement>('.tag-item.is-active')
    active?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' })
}

// ========== 标签同步 ==========
// 路由变化时记录标签（immediate 保证首次进入也有标签）
watch(
    () => route.fullPath,
    () => {
        tagsStore.addView(route)
        closeMenu()
        nextTick(scrollToActive)
    },
    { immediate: true },
)

// 点击页面其它区域收起右键菜单
onMounted(() => document.addEventListener('click', closeMenu))
onBeforeUnmount(() => document.removeEventListener('click', closeMenu))
</script>

<style scoped lang="less">
.tags-view {
    position: relative;
    height: 40px;
    flex-shrink: 0;
    background-color: #fff;
    border-bottom: 1px solid #e9e9e9;
    padding: 0 10px;
}

.tags-scroll {
    display: flex;
    align-items: center;
    height: 100%;
    overflow-x: auto;
    overflow-y: hidden;
    white-space: nowrap;

    // 细滚动条
    &::-webkit-scrollbar {
        height: 4px;
    }

    &::-webkit-scrollbar-thumb {
        background: #c0c4cc;
        border-radius: 2px;
    }
}

.tag-item {
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
    height: 28px;
    padding: 0 10px;
    margin-right: 6px;
    font-size: 12px;
    color: #495060;
    background-color: #fff;
    border: 1px solid #d8dce5;
    border-radius: 3px;
    cursor: pointer;
    user-select: none;
    transition: all 0.2s;

    &:hover {
        color: #1890ff;
        border-color: #1890ff;
    }

    &.is-active {
        color: #fff;
        background-color: #1890ff;
        border-color: #1890ff;

        .tag-close:hover {
            background-color: rgba(0, 0, 0, 0.2);
        }
    }

    .tag-title {
        line-height: 1;
    }

    .tag-close {
        width: 14px;
        height: 14px;
        margin-left: 4px;
        font-size: 12px;
        border-radius: 50%;
        transition: background-color 0.2s;

        &:hover {
            background-color: rgba(0, 0, 0, 0.12);
        }
    }
}

.context-menu {
    position: fixed;
    z-index: 3000;
    min-width: 110px;
    padding: 6px 0;
    background-color: #fff;
    border-radius: 4px;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.15);

    li {
        padding: 8px 16px;
        font-size: 13px;
        color: #303133;
        cursor: pointer;

        &:hover {
            background-color: #f5f7fa;
            color: #1890ff;
        }
    }
}
</style>
