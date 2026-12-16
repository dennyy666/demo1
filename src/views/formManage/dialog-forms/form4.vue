<!-- src/views/collection/index.vue -->
<script setup lang="ts">
import { ref } from 'vue'
import AddCollectionModal from './AddCollectionModal.vue'

const list = ref<any[]>([])          // 列表数据（真实项目由接口返回）
const modalRef = ref<InstanceType<typeof AddCollectionModal>>()

// 触发入口 1：顶栏"新增"
const openAdd = () => modalRef.value?.open()

// 触发入口 2：行内"编辑"，传入行数据回填
const openEdit = (row: Record<string, any>) => modalRef.value?.open(row)

const onSuccess = () => {
  // 提交成功后刷新列表
  // fetchList()
}
</script>

<template>
  <div>
    <!-- 触发按钮：放在页面层 -->
    <el-button type="primary" @click="openAdd">新增收款</el-button>

    <el-table :data="list" border>
      <el-table-column prop="clientName" label="客户" />
      <el-table-column prop="gatheringAmount" label="收款金额" />
      <el-table-column label="操作" width="120">
        <template #default="{ row }">
          <el-button link type="primary" @click="openEdit(row)">编辑</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 弹窗子组件：挂载在页面内，不配路由 -->
    <AddCollectionModal ref="modalRef" @success="onSuccess" />
  </div>
</template>
