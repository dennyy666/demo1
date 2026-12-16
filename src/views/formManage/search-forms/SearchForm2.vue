<template>
  <div class="search-panel">
    <el-form
      ref="formRef"
      :model="form"
      label-width="80px"
      class="search-form"
      @submit.prevent
    >
      <!-- ===== 常驻字段 ===== -->
      <el-form-item label="英雄名称" prop="name">
        <el-input
          v-model.trim="form.name"
          placeholder="请输入英雄名称"
          clearable
          @keyup.enter="handleSearch"
        />
      </el-form-item>

      <el-form-item label="手机号" prop="mobile">
        <el-input
          v-model.trim="form.mobile"
          placeholder="请输入手机号"
          maxlength="11"
          clearable
          @keyup.enter="handleSearch"
        />
      </el-form-item>

      <el-form-item label="角色" prop="role">
        <el-select v-model="form.role" placeholder="请选择角色" clearable>
          <el-option
            v-for="item in roleOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>

      <!-- ===== 折叠字段 ===== -->
      <template v-if="expanded">
        <el-form-item label="位置" prop="position">
          <el-select v-model="form.position" placeholder="请选择位置" clearable>
            <el-option
              v-for="item in positionOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>

        <el-form-item label="状态" prop="status">
          <el-select v-model="form.status" placeholder="请选择状态" clearable>
            <el-option
              v-for="item in statusOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>

        <el-form-item label="创建时间" prop="createTime" class="date-item">
          <el-date-picker
            v-model="form.createTime"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            value-format="YYYY-MM-DD"
            clearable
          />
        </el-form-item>
      </template>

      <!-- ===== 操作区 ===== -->
      <div class="form-actions">
        <el-button type="primary" :icon="Search" @click="handleSearch">查询</el-button>
        <el-button :icon="Refresh" @click="handleReset">重置</el-button>
        <el-button link type="primary" class="toggle-btn" @click="toggleExpand">
          {{ expanded ? '收起' : '展开' }}
          <el-icon class="toggle-icon">
            <ArrowUp v-if="expanded" />
            <ArrowDown v-else />
          </el-icon>
        </el-button>
      </div>
    </el-form>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { Search, Refresh, ArrowDown, ArrowUp } from '@element-plus/icons-vue'

defineOptions({ name: 'SearchForm1' })

const emit = defineEmits(['search'])

const formRef = ref(null)
const expanded = ref(false)

/* ---------- 下拉选项 ---------- */
const roleOptions = [
  { label: '剑士', value: '1' },
  { label: '射手', value: '2' },
  { label: '坦克', value: '3' },
  { label: '法师', value: '4' }
]

const positionOptions = [
  { label: '上单', value: '1' },
  { label: '中单', value: '2' },
  { label: '打野', value: '3' },
  { label: 'ADC', value: '4' },
  { label: '辅助', value: '5' }
]

const statusOptions = [
  { label: '启用', value: '1' },
  { label: '禁用', value: '0' }
]

/* ---------- 表单数据 ---------- */
const form = reactive({
  name: '',
  mobile: '',
  role: '',
  position: '',
  status: '',
  createTime: []
})

/* ---------- 组装查询参数 ---------- */
const buildParams = () => {
  const { createTime, ...rest } = form
  return {
    ...rest,
    createTimeStart: createTime?.[0] || '',
    createTimeEnd: createTime?.[1] || ''
  }
}

/* ---------- 查询 ---------- */
const handleSearch = () => {
  emit('search', buildParams())
}

/* ---------- 重置 ---------- */
const handleReset = () => {
  formRef.value?.resetFields()
  // 重置后通常需要重新拉取一次列表
  emit('search', buildParams())
}

/* ---------- 展开 / 收起 ---------- */
const toggleExpand = () => {
  expanded.value = !expanded.value
}
</script>

<style scoped>
.search-panel {
  background: #fff;
  padding: 16px 16px 0;
  border-radius: 4px;
  margin-bottom: 12px;
}

.search-form {
  display: flex;
  flex-wrap: wrap;
  column-gap: 16px;
}

.search-form :deep(.el-form-item) {
  width: 280px;
  margin-bottom: 16px;
  margin-right: 0;
}

.search-form :deep(.el-form-item.date-item) {
  width: 360px;
}

.search-form :deep(.el-form-item__content) {
  flex: 1;
  min-width: 0;
}

.search-form :deep(.el-input),
.search-form :deep(.el-select),
.search-form :deep(.el-date-editor) {
  width: 100%;
}

/* 操作区：独立占一行，靠右对齐 */
.form-actions {
  width: 100%;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
}

.form-actions :deep(.el-button + .el-button) {
  margin-left: 0;
}

.toggle-btn {
  padding-left: 4px;
  padding-right: 4px;
}

.toggle-icon {
  margin-left: 2px;
}

@media (max-width: 768px) {
  .search-form :deep(.el-form-item),
  .search-form :deep(.el-form-item.date-item) {
    width: 100%;
  }
}
</style>
