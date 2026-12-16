<!--
  运行前提：
  1. main.ts 中已 app.use(ElementPlus) 并引入样式
  2. Vue >= 3.3（使用了 defineOptions / defineEmits 类型语法）
  3. Element Plus >= 2.3
-->
<script setup lang="ts">
import { computed, nextTick, ref, useAttrs, watch } from 'vue'
import type { TableInstance } from 'element-plus'

defineOptions({ inheritAttrs: false })

type RowKey = string | ((row: any) => string)

interface Props {
  /** 表格数据（受控，由外部通过请求/缓存维护） */
  data?: any[]
  /** 加载态 */
  loading?: boolean
  /** 行唯一标识，选择列跨页保留依赖它 */
  rowKey?: RowKey

  /* ---------------- 分页 ---------------- */
  total?: number
  /** 当前页，支持 v-model:page */
  page?: number
  /** 每页条数，支持 v-model:pageSize */
  pageSize?: number
  pageSizes?: number[]
  paginationLayout?: string
  showPagination?: boolean
  hideOnSinglePage?: boolean
  paginationBackground?: boolean

  /* ---------------- 选择 ---------------- */
  selectable?: boolean
  /** 跨页保留选中项 */
  reserveSelection?: boolean
  /** 受控选中行，支持 v-model:selection */
  selection?: any[]
  selectionWidth?: number | string
  selectableFn?: (row: any, index: number) => boolean

  /* ---------------- 空态 / 外观 ---------------- */
  emptyText?: string
  height?: string | number
  maxHeight?: string | number
  border?: boolean
  stripe?: boolean
  size?: '' | 'large' | 'default' | 'small'
}

const props = withDefaults(defineProps<Props>(), {
  data: () => [],
  loading: false,
  rowKey: 'id',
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
  (e: 'update:selection', rows: any[]): void
  (e: 'pagination-change', payload: { page: number; pageSize: number }): void
  (e: 'selection-change', rows: any[]): void
}>()

/* ==================== $attrs 分发 ==================== */
const attrs = useAttrs()
// class / style 挂在根节点，其余属性与事件透传给 el-table
const rootClass = computed(() => attrs.class)
const rootStyle = computed(() => attrs.style)
const tableAttrs = computed(() => {
  const { class: _class, style: _style, ...rest } = attrs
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
  // el-pagination 在 size 变化时可能联动触发 current-change，做一次幂等保护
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
const getRowKey = (row: any): string =>
  typeof props.rowKey === 'function' ? props.rowKey(row) : String(row[props.rowKey])

function handleSelectionChange(rows: any[]) {
  emit('update:selection', rows)
  emit('selection-change', rows)
}

// 选中回显：外部传入 selection 时，把当前页命中的行勾上
// 依赖 row-key 唯一稳定；reserve-selection 会保留跨页的选中项
watch(
  () => [props.selection, props.data] as const,
  async () => {
    if (!props.selectable || !props.selection) return
    await nextTick()
    const selectedKeys = new Set(props.selection.map(getRowKey))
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

function toggleRowSelection(row: any, selected?: boolean) {
  tableRef.value?.toggleRowSelection(row, selected)
}

function getSelection(): any[] {
  return tableRef.value?.getSelectionRows() ?? []
}

function refreshLayout() {
  tableRef.value?.doLayout()
}

defineExpose({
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
      :row-key="rowKey"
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
        :selectable="selectableFn"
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