<template>
    <div class="not-found">
        <el-result icon="warning" title="404" sub-title="抱歉，您访问的页面不存在">
            <template #extra>
                <el-button type="primary" @click="goHome">返回首页</el-button>
            </template>
        </el-result>
    </div>
</template>

<script setup lang="ts">
const router = useRouter()

const goHome = () => {
    router.push('/layout')
}
</script>

<style scoped lang="less">
.not-found {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 100vh;
}
</style>