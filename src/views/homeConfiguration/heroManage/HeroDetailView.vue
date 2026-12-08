<template>
    <el-card class="detail-card">
        <template #header>
            <div class="card-header">
                <span class="title">英雄详情</span>
                <el-button @click="goBack">返回列表</el-button>
            </div>
        </template>

        <div v-if="loading" class="detail-body">
            <el-skeleton :rows="6" animated />
        </div>
        <el-result v-else-if="!hero" icon="warning" title="未找到英雄" sub-title="该英雄可能已被删除，请返回列表重新查看">
            <template #extra>
                <el-button type="primary" @click="goBack">返回列表</el-button>
            </template>
        </el-result>
        <div v-else class="detail-body">
            <el-descriptions :column="2" border>
                <el-descriptions-item label="英雄名">{{ hero.name }}</el-descriptions-item>
                <el-descriptions-item label="手机号">{{ hero.mobile }}</el-descriptions-item>
                <el-descriptions-item label="角色">
                    {{ hero.roleName || ROLE_LABELS[hero.role] || '-' }}
                </el-descriptions-item>
                <el-descriptions-item label="位置">
                    {{ hero.positionName || POSITION_LABELS[hero.position] || '-' }}
                </el-descriptions-item>
                <el-descriptions-item label="状态">
                    <el-tag :type="isEnabled ? 'success' : 'info'">{{ isEnabled ? '启用' : '禁用' }}</el-tag>
                </el-descriptions-item>
                <el-descriptions-item label="创建时间">{{ hero.createTime || '-' }}</el-descriptions-item>
                <el-descriptions-item label="备注" :span="2">{{ hero.remark || '-' }}</el-descriptions-item>
            </el-descriptions>
        </div>
    </el-card>
</template>
<script setup lang="ts">
defineOptions({ name: 'heroManageDetail' })
import { ElDescriptions, ElDescriptionsItem, ElSkeleton } from 'element-plus'
import { http } from '@/utils/request'

// ========== 类型定义 ==========
// 英雄详情数据结构
interface HeroItem {
    id: number
    name: string
    mobile: string
    role: string
    position: string
    status: string
    remark: string
    roleName?: string
    positionName?: string
    createTime?: string
}

// ========== 常量 ==========
const HERO_STORAGE_KEY = 'hero_data' // localStorage 中保存英雄数据的键名

// 角色、位置编码到名称的映射，详情数据缺少名称时兜底展示
const ROLE_LABELS: Record<string, string> = {
    '1': '剑士',
    '2': '射手',
    '3': '坦克',
    '4': '法师',
}
const POSITION_LABELS: Record<string, string> = {
    '1': '上单',
    '2': '中单',
    '3': '打野',
    '4': 'ADC',
    '5': '辅助',
}

// ========== 路由与页面状态 ==========
const route = useRoute()
const router = useRouter()
const hero = ref<HeroItem | null>(null) // 当前英雄详情
const loading = ref(true) // 是否正在加载

// 当前英雄是否为启用状态
const isEnabled = computed(() => String(hero.value?.status) === '1')

// ========== 数据获取 ==========
// 从 localStorage 中按 ID 查找英雄
const findLocalHero = (id: number): HeroItem | null => {
    try {
        const data = localStorage.getItem(HERO_STORAGE_KEY)
        const heroes: HeroItem[] = data ? JSON.parse(data) : []
        return heroes.find((item) => Number(item.id) === id) ?? null
    } catch {
        return null
    }
}

// 根据路由参数中的 ID 加载英雄详情，本地没有时回退到静态数据
const loadHero = () => {
    const id = Number(route.params.id)
    if (!Number.isFinite(id)) {
        hero.value = null
        loading.value = false
        return
    }

    const localHero = findLocalHero(id)
    if (localHero) {
        hero.value = localHero
        loading.value = false
        return
    }

    loading.value = true
    http
        .get('static/hero.json', { name: 'dennyy666' })
        .then((res: any) => {
            const heroes: HeroItem[] = Array.isArray(res) ? res : []
            hero.value = heroes.find((item) => Number(item.id) === id) ?? null
        })
        .catch(() => {
            hero.value = null
        })
        .finally(() => {
            loading.value = false
        })
}

// ========== 返回列表 ==========
const goBack = () => {
    router.push({ name: 'heroManage' })
}

// ========== 生命周期 ==========
// 首次进入及路由参数变化时，按最新 ID 重新加载详情
watch(() => route.params.id, loadHero, { immediate: true })
</script>

<style scoped lang="less">
.detail-card {
    border: none;
    box-shadow: none;
}

.card-header {
    display: flex;
    align-items: center;
    justify-content: space-between;

    .title {
        font-size: 16px;
        font-weight: 600;
        color: #303133;
    }
}

.detail-body {
    max-width: 900px;
    margin: 8px auto 0;
}
</style>
