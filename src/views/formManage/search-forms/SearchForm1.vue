<!-- src/views/user/query.vue —— QuerySchemaForm 验证页 -->
<script setup lang="ts">
import { ref } from 'vue'
import { QuerySchemaForm } from '@/components/schema-form'
import type { FormField } from '@/components/schema-form'

/**
 * 字段里故意给 keyword 加了 required 规则，
 * 用来验证"查询按钮不会触发校验"（红字不应出现）。
 */
const fields: FormField[] = [
  {
    prop: 'keyword',
    label: '关键字',
    type: 'input',
    placeholder: '姓名 / 手机号',
    rules: [{ required: true, message: '关键字必填（查询时不应触发）', trigger: 'blur' }],
  },
  {
    prop: 'status',
    label: '状态',
    type: 'select',
    options: [
      { label: '启用', value: 1 },
      { label: '停用', value: 0 },
    ],
  },
  {
    prop: 'createdAt',
    label: '创建时间',
    type: 'date-picker',
    props: { type: 'date', format: 'YYYY-MM-DD', valueFormat: 'YYYY-MM-DD' },
  },
]

/** 用日志把每次 search 的参数可视化，方便对照按钮行为 */
const searchLog = ref<string[]>([])

const onSearch = (params: Record<string, any>) => {
  const line = `${new Date().toLocaleTimeString()} → ${JSON.stringify(params)}`
  searchLog.value.unshift(line)
  console.log('[query.vue] search:', params)
}

const onExport = () => {
  console.log('[query.vue] 导出自定义按钮被点击')
}
</script>

<template>
  <div style="padding: 16px">
    <h3>QuerySchemaForm 验证页</h3>
    <ul style="color: #666; font-size: 13px; line-height: 1.8">
      <li><b>验证 1</b>：不填任何内容直接点"查询"，<b>不出现</b>关键字必填红字</li>
      <li><b>验证 2</b>：点"重置"后，下方日志新增一条空参数记录（重置即查询）</li>
      <li><b>验证 3</b>：#actions 插槽里的"用插槽触发查询"按钮能拿到 search</li>
      <li><b>验证 4</b>：#field-status 插槽覆盖后，状态下拉多了"全部"选项</li>
    </ul>

    <QuerySchemaForm :fields="fields" @search="onSearch">
      <!-- 验证 4：覆盖 status 字段，加一个"全部"选项（值为 undefined） -->
      <template #field-status="{ field, model }">
        <el-select v-model="model[field.prop]" clearable placeholder="自定义状态选择" style="width: 100%">
          <!-- <el-option label="全部" :value="undefined" /> -->
          <el-option
            v-for="opt in field.options"
            :key="opt.value"
            :label="opt.label"
            :value="opt.value"
          />
        </el-select>
      </template>

      <!-- 验证 3：actions 插槽，作用域透传 search / reset -->
      <template #actions="{ search, reset }">
        <el-button @click="search">用插槽触发查询</el-button>
        <el-button @click="reset">用插槽触发重置</el-button>
        <el-button type="warning" @click="onExport">导出</el-button>
      </template>
    </QuerySchemaForm>

    <div style="margin-top: 16px">
      <h4>search 日志（最新在上）</h4>
      <pre style="background: #f5f5f5; padding: 8px; min-height: 60px">{{
        searchLog.join('\n') || '（空）'
      }}</pre>
    </div>
  </div>
</template>