<!-- src/views/user/index.vue -->
<script setup lang="ts">
import { ref } from 'vue'
import { QuerySchemaForm } from '@/components/schema-form'
import UserFormModal from './UserFormModal.vue'      // ← 弹窗是页面内的子组件
import { userQueryFields } from './schema'

const list = ref<any[]>([])
const modalRef = ref<InstanceType<typeof UserFormModal>>()

const onSearch = (params: Record<string, any>) => {
  // 真实项目：调用列表接口，把 params 作为查询参数
  console.log('查询参数', params)
}

// 列表页触发弹窗：新增传空对象，编辑传行数据
const handleCreate = () => modalRef.value?.open()
const handleEdit = (row: Record<string, any>) => modalRef.value?.open(row)
</script>

<template>
  <div>
    <QuerySchemaForm :fields="userQueryFields" @search="onSearch" />

    <!-- 操作按钮：触发弹窗 -->
    <el-button type="primary" @click="handleCreate">新增用户</el-button>

    <!-- 占位：真实项目替换为 <DataTable /> -->
    <el-table :data="list" border>
      <el-table-column prop="name" label="姓名" />
      <el-table-column prop="status" label="状态" />
      <el-table-column label="操作" width="120">
        <template #default="{ row }">
          <el-button link type="primary" @click="handleEdit(row)">编辑</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 弹窗挂载在页面内，通过 ref 的 open() 命令式打开 -->
    <UserFormModal ref="modalRef" />
  </div>
</template>