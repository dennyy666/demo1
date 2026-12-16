<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import type { ComponentExposed } from 'vue-component-type-helpers'
import { ElMessage, ElMessageBox } from 'element-plus'
import DataTable from '@/components/DataTable/DataTable.vue'

interface UserItem {
  id: number
  name: string
  status: 0 | 1
  createdAt: string
}

const query = reactive({ page: 1, pageSize: 10 })
const list = ref<UserItem[]>([])
const total = ref(0)
const loading = ref(false)

// 泛型推断：DataTable 的 T 由 :data="list" 推断为 UserItem
// 因此 selectedRows 必须且只能是 UserItem[]
const selectedRows = ref<UserItem[]>([])

const tableRef = ref<ComponentExposed<typeof DataTable>>()

async function fetchList() {
  loading.value = true
  try {
    await new Promise((r) => setTimeout(r, 300))
    const all: UserItem[] = Array.from({ length: 42 }, (_, i) => ({
      id: i + 1,
      name: `用户 ${i + 1}`,
      status: (i % 2) as 0 | 1,
      createdAt: '2024-01-01 12:00:00',
    }))
    const start = (query.page - 1) * query.pageSize
    list.value = all.slice(start, start + query.pageSize)
    total.value = all.length
  } finally {
    loading.value = false
  }
}

function onEdit(row: UserItem) {
  ElMessage.info(`编辑 ${row.name}`)
}

async function onDelete(row: UserItem) {
  await ElMessageBox.confirm(`确认删除「${row.name}」？`, '提示', { type: 'warning' })
  ElMessage.success('删除成功')
  fetchList()
}

function batchDelete() {
  // selectedRows 类型为 UserItem[]，无需 any
  if (!selectedRows.value.length) return ElMessage.warning('请先选择数据')
  ElMessage.success(`已选择 ${selectedRows.value.length} 条（含跨页）`)
}

/** 演示通过 ref 调用暴露方法，返回值类型为 UserItem[] */
function selectFirstRow() {
  const first = list.value[0]
  if (!first) return
  // 参数 row 类型为 UserItem
  tableRef.value?.toggleRowSelection(first, true)
}

/** 演示 selectableFn 参数类型收窄为 UserItem */
function isRowSelectable(row: UserItem, _index: number) {
  return row.status === 1
}

/** 演示 getSelection 返回 UserItem[] */
function printSelection() {
  const rows = tableRef.value?.getSelection() ?? []
  // rows 类型为 UserItem[]，可安全访问 row.id / row.name
  ElMessage.info(rows.map((r:any) => r.name).join(', '))
}

onMounted(fetchList)
</script>

<template>
  <div class="page">
    <div class="page__toolbar">
      <el-button type="primary" @click="batchDelete">
        批量删除（{{ selectedRows.length }}）
      </el-button>
      <el-button @click="selectFirstRow">勾选第一行</el-button>
      <el-button @click="printSelection">打印选中项</el-button>
    </div>

    <!-- 分页、选择、空态、加载态全部由 DataTable 接管 -->
    <DataTable
      ref="tableRef"
      v-model:page="query.page"
      v-model:page-size="query.pageSize"
      v-model:selection="selectedRows"
      :data="list"
      :loading="loading"
      :total="total"
      row-key="id"
      selectable
      :selectable-fn="isRowSelectable"
      border
      stripe
      @pagination-change="fetchList"
    >
      <!-- 列内容自由编写，封装层不介入 -->
      <el-table-column prop="id" label="ID" width="80" />
      <el-table-column prop="name" label="名称" min-width="160" show-overflow-tooltip />
      <el-table-column prop="status" label="状态" width="100">
        <template #default="{ row }">
          <el-tag :type="row.status === 1 ? 'success' : 'info'" size="small">
            {{ row.status === 1 ? '启用' : '停用' }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="createdAt" label="创建时间" width="180" />
      <el-table-column label="操作" width="160" fixed="right">
        <template #default="{ row }">
          <el-button link type="primary" @click="onEdit(row as UserItem)">编辑</el-button>
          <el-button link type="danger" @click="onDelete(row as UserItem)">删除</el-button>
        </template>
      </el-table-column>
    </DataTable>
  </div>
</template>

<style scoped>
.page {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 16px;
  box-sizing: border-box;
}
.page__toolbar {
  margin-bottom: 12px;
}
</style>