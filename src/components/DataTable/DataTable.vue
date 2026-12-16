<!--
  运行前提：
  1. Vue >= 3.3（使用 <script setup generic="...">）
  2. Element Plus >= 2.3
  3. vue-tsc >= 1.6（模板类型推断）
-->
<script
  setup
  lang="ts"
  generic="T extends Record<string, any>"
>
import { computed, nextTick, ref, useAttrs, watch } from 'vue'
import type { TableInstance } from 'element-plus'

defineOptions({ inheritAttrs: false })

/* ==================== 类型 ==================== */

/** 行唯一标识：T 的字段名，或自定义取值函数 */
type RowKey<T> = keyof T | ((row: T) => string | number)

interface Props<T extends Record<string, any>> {
  /** 表格数据（受控，由外部整体替换） */
  data?: T[]
  loading?: boolean
  /** 行唯一标识，选择列跨页保留依赖它；不传时默认取 row['id'] */
  rowKey?: RowKey<T>

  /* ---------------- 分页 ---------------- */
  total?: number
  page?: number
  pageSize?: number
  pageSizes?: number[]
  paginationLayout?: string
  showPagination?: boolean
  hideOnSinglePage?: boolean
  paginationBackground?: boolean

  /* ---------------- 选择 ---------------- */
  selectable?: boolean
  reserveSelection?: boolean
  /** 受控选中行，支持 v-model:selection */
  selection?: T[]
  selectionWidth?: number | string
  selectableFn?: (row: T, index: number) => boolean

  /* ---------------- 空态 / 外观 ---------------- */
  emptyText?: string
  height?: string | number
  maxHeight?: string | number
  border?: boolean
  stripe?: boolean
  size?: '' | 'large' | 'default' | 'small'
}

const props = withDefaults(defineProps<Props<T>>(), {
  data: () => [],
  loading: false,
  total: 0,
  page: 1,
  pageSize: 20,
  pageSizes: () => [10, 20, 50, 100],
  paginationLayout: 'total, sizes, prev, pager, next, jumper',
  showPagination: true,
  hideOnSinglePage: false,
  paginationBackground: true,
  selectable: false,
  reserveSelection: true,
  selectionWidth: 50,
  emptyText: '暂无数据',
  border: false,
  stripe: false,
  size: 'default',
})

const emit = defineEmits<{
  (e: 'update:page', page: number): void
  (e: 'update:pageSize', pageSize: number): void
  (e: 'update:selection', rows: T[]): void
  (e: 'pagination-change', payload: { page: number; pageSize: number }): void
  (e: 'selection-change', rows: T[]): void
}>()

/* ==================== $attrs 分发 ==================== */

const attrs = useAttrs()
const rootClass = computed(() => attrs.class as any)
const rootStyle = computed(() => attrs.style as any)

const tableAttrs = computed<Record<string, any>>(() => {
  const rest: Record<string, any> = { ...attrs }
  delete rest.class
  delete rest.style
  return rest
})

const tableRef = ref<TableInstance>()

/* ==================== 分页 ==================== */

const innerPage = ref(props.page)
const innerPageSize = ref(props.pageSize)

watch(
  () => props.page,
  (v) => (innerPage.value = v)
)
watch(
  () => props.pageSize,
  (v) => (innerPageSize.value = v)
)

function handleCurrentChange(page: number) {
  // 幂等保护：size 变化时 el-pagination 可能联动触发 current-change
  if (page === innerPage.value) return
  innerPage.value = page
  emit('update:page', page)
  emit('pagination-change', { page, pageSize: innerPageSize.value })
}

function handleSizeChange(size: number) {
  innerPageSize.value = size
  innerPage.value = 1
  emit('update:pageSize', size)
  emit('update:page', 1)
  emit('pagination-change', { page: 1, pageSize: size })
}

/* ==================== 选择 ==================== */

function getRowKey(row: T): string {
  const key = props.rowKey ?? ('id' as keyof T)
  if (typeof key === 'function') return String(key(row))
  return String(row[key])
}

/** 传给 el-table 的 row-key：把 keyof T 转成 string，函数则包装为 (row: any) => string */
const tableRowKey = computed<string | ((row: any) => string)>(() => {
  const key = props.rowKey ?? ('id' as keyof T)
  if (typeof key === 'function') {
    return (row: any) => String(key(row as T))
  }
  return String(key)
})

/** 传给 el-table-column 的 selectable，把 any 收窄为 T */
const tableSelectable = computed<((row: any, index: number) => boolean) | undefined>(() => {
  const fn = props.selectableFn
  if (!fn) return undefined
  return (row: any, index: number) => fn(row as T, index)
})

function handleSelectionChange(rows: T[]) {
  emit('update:selection', rows)
  emit('selection-change', rows)
}

// 选中回显：外部传入 selection 时，把当前页命中的行勾上
// 依赖 row-key 唯一稳定；reserve-selection 会保留跨页选中项
watch(
  () => [props.selection, props.data] as const,
  async ([selection]) => {
    if (!props.selectable || !selection) return
    await nextTick()
    const selectedKeys = new Set(selection.map((r) => getRowKey(r)))
    props.data.forEach((row) => {
      tableRef.value?.toggleRowSelection(row, selectedKeys.has(getRowKey(row)))
    })
  },
  { immediate: true }
)

/* ==================== 对外方法 ==================== */

function clearSelection() {
  // el-table 内部会 emit selection-change，无需手动再 emit
  tableRef.value?.clearSelection()
}

function toggleRowSelection(row: T, selected?: boolean) {
  tableRef.value?.toggleRowSelection(row, selected)
}

function getSelection(): T[] {
  return (tableRef.value?.getSelectionRows() as T[]) ?? []
}

function refreshLayout() {
  tableRef.value?.doLayout()
}

defineExpose({
  /** 原始 el-table 实例，作为 escape hatch */
  tableRef,
  clearSelection,
  toggleRowSelection,
  getSelection,
  refreshLayout,
})
</script>

<template>
  <div class="data-table" :class="rootClass" :style="rootStyle">
    <el-table
      ref="tableRef"
      v-bind="tableAttrs"
      v-loading="loading"
      :class="{ 'data-table__table--flex': !height && !maxHeight }"
      :data="data"
      :row-key="tableRowKey"
      :height="height"
      :max-height="maxHeight"
      :border="border"
      :stripe="stripe"
      :size="size"
      @selection-change="handleSelectionChange"
    >
      <!-- 选择列：由封装层统一产出，使用方无需关心 reserve-selection -->
      <el-table-column
        v-if="selectable"
        type="selection"
        :width="selectionWidth"
        :reserve-selection="reserveSelection"
        :selectable="tableSelectable"
      />

      <!-- 列内容完全交给使用方 -->
      <slot />

      <!-- 空态插槽可覆盖 -->
      <template #empty>
        <slot name="empty">
          <el-empty :description="emptyText" :image-size="80" />
        </slot>
      </template>
    </el-table>

    <div v-if="showPagination" class="data-table__pagination">
      <el-pagination
        :current-page="innerPage"
        :page-size="innerPageSize"
        :total="total"
        :page-sizes="pageSizes"
        :layout="paginationLayout"
        :background="paginationBackground"
        :hide-on-single-page="hideOnSinglePage"
        @current-change="handleCurrentChange"
        @size-change="handleSizeChange"
      />
    </div>
  </div>
</template>

<style scoped>
.data-table {
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 0;
}

/* 未显式指定 height/maxHeight 时，让表格自动撑满剩余高度，表头固定 */
.data-table__table--flex {
  flex: 1;
  min-height: 0;
}

.data-table__pagination {
  display: flex;
  justify-content: flex-end;
  flex-shrink: 0;
  padding-top: 12px;
}
</style>