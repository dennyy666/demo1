<script setup lang="ts">
import { ref } from 'vue'
import type { ComponentExposed } from 'vue-component-type-helpers'
import { ElMessage, ElMessageBox } from 'element-plus'
import { useTable } from '@/composables/useTable'

/* ==================== 业务类型 ==================== */

interface UserItem {
  id: number
  name: string
  status: 0 | 1
  createdAt: string
}

interface UserQuery {
  keyword?: string
  status?: 0 | 1
}

/* ==================== 模拟接口 ==================== */

async function fetchUsers(params: { page: number; pageSize: number } & UserQuery) {
  await new Promise((r) => setTimeout(r, 300))
  const all: UserItem[] = Array.from({ length: 42 }, (_, i) => ({
    id: i + 1,
    name: `用户 ${i + 1}`,
    status: (i % 2) as 0 | 1,
    createdAt: '2024-01-01 12:00:00',
  }))
  const keyword = params.keyword?.trim()
  const filtered = all.filter((u) => {
    if (keyword && !u.name.includes(keyword)) return false
    if (params.status !== undefined && u.status !== params.status) return false
    return true
  })
  const start = (params.page - 1) * params.pageSize
  return {
    list: filtered.slice(start, start + params.pageSize),
    total: filtered.length,
  }
}

/* ==================== 表格数据（useTable） ==================== */

const { query, list, total, loading, fetchList, reset } = useTable<UserItem, UserQuery>(
  fetchUsers,
  {
    immediate: true,
    defaultPageSize: 10,
    defaultParams: { keyword: '', status: undefined },
    onError: (err) => ElMessage.error('加载失败，请重试'),
  }
)

/* ==================== 选择 ==================== */

const selectedRows = ref<UserItem[]>([])

/** 泛型组件实例类型：暴露方法的 T 由实例化位置推断，这里等价 any 安全调用 */
const tableRef = ref<ComponentExposed<typeof DataTable>>()

/* ==================== 操作 ==================== */

function onEdit(row: UserItem) {
  ElMessage.info(`编辑 ${row.name}`)
}

async function onDelete(row: UserItem) {
  await ElMessageBox.confirm(`确认删除「${row.name}」？`, '提示', { type: 'warning' })
  ElMessage.success('删除成功')
  fetchList()
}

function batchDelete() {
  if (!selectedRows.value.length) return ElMessage.warning('请先选择数据')
  ElMessage.success(`已选择 ${selectedRows.value.length} 条（含跨页）`)
}

/** 搜索：回到第一页再请求 */
function onSearch() {
  query.page = 1
  fetchList()
}

/** 重置：清空 keyword / status，回到默认分页并重新请求 */
function onReset() {
  reset()
}

/** 演示通过 ref 调用暴露方法（泛型组件下实例方法参数类型退化为 any，运行时按 UserItem 传参） */
function selectFirstRow() {
  const first = list.value[0]
  if (!first) return
  tableRef.value?.toggleRowSelection(first, true)
}

function printSelection() {
  const rows = (tableRef.value?.getSelection() as UserItem[]) ?? []
  ElMessage.info(rows.map((r) => r.name).join(', '))
}

/* ==================== 选择逻辑 ==================== */

function isRowSelectable(row: UserItem, _index: number) {
  return row.status === 1
}
</script>

<template>
  <div class="page">
    <!-- 搜索栏 -->
    <div class="page__toolbar">
      <el-input
        v-model="query.keyword"
        placeholder="按名称搜索"
        clearable
        style="width: 200px"
        @keyup.enter="onSearch"
      />
      <el-select v-model="query.status" placeholder="状态" clearable style="width: 120px">
        <el-option label="启用" :value="1" />
        <el-option label="停用" :value="0" />
      </el-select>
      <el-button type="primary" @click="onSearch">查询</el-button>
      <el-button @click="onReset">重置</el-button>
      <el-button type="primary" plain @click="batchDelete">
        批量删除（{{ selectedRows.length }}）
      </el-button>
      <el-button @click="selectFirstRow">勾选第一行</el-button>
      <el-button @click="printSelection">打印选中项</el-button>
    </div>

    <!-- 表格：分页/选择/空态/加载态由 DataTable 接管；数据/请求由 useTable 接管 -->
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
      <el-table-column prop="id" label="ID" width="80" />
      <el-table-column prop="name" label="名称" min-width="160" show-overflow-tooltip />
      <el-table-column prop="status" label="状态" width="100">
        <template #default="{ row }">
          <el-tag :type="(row as UserItem).status === 1 ? 'success' : 'info'" size="small">
            {{ (row as UserItem).status === 1 ? '启用' : '停用' }}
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
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
  flex-wrap: wrap;
}
</style>