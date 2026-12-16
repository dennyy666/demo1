<!-- src/components/schema-form/variants/QuerySchemaForm.vue -->
<script setup lang="ts">
import { computed, useSlots } from 'vue'
import SchemaForm from '../core/SchemaForm.vue'
import { useSchemaForm } from '../core/useSchemaForm'
import type { FormField } from '../core/types'

const props = defineProps<{ fields?: FormField[] }>()
const emit = defineEmits<{ search: [data: Record<string, any>] }>()

const slots = useSlots()

const defaultFields: FormField[] = [
  { prop: 'keyword', label: '关键字', type: 'input' },
  {
    prop: 'status', label: '状态', type: 'select',
    options: [{ label: '启用', value: 1 }, { label: '停用', value: 0 }],
  },
]

const { model, fields, formRef, getValues, resetModel } = useSchemaForm(props.fields ?? defaultFields)

// 只透传 field-* 插槽给 SchemaForm，避免 actions 等外部插槽被误透传
const fieldSlotNames = computed(() =>
  Object.keys(slots).filter((name) => name.startsWith('field-')),
)

const search = () => emit('search', getValues())

const reset = () => {
  resetModel()
  search()
}
</script>

<template>
  <div class="query-bar">
    <SchemaForm ref="formRef" :model="model" :fields="fields">
      <template v-for="name in fieldSlotNames" :key="name" #[name]="scope">
        <slot :name="name" v-bind="scope" />
      </template>
    </SchemaForm>
    <el-button type="primary" @click="search">查询</el-button>
    <el-button @click="reset">重置</el-button>
    <!-- 业务额外操作按钮：透传 search / reset 便于复用 -->
    <slot name="actions" :search="search" :reset="reset" />
  </div>
</template>