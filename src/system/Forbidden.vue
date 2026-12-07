<template>
    <div class="forbidden">
        <el-result icon="error" title="403" sub-title="抱歉，您没有权限访问该页面">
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
.forbidden {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 100vh;
}
</style>
