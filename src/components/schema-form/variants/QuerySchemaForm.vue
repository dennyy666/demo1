<!-- src/components/schema-form/variants/QuerySchemaForm.vue -->
<script setup lang="ts">
import SchemaForm from '../core/SchemaForm.vue'
import { useSchemaForm } from '../core/useSchemaForm'
import type { FormField } from '../core/types'

const props = defineProps<{ fields?: FormField[] }>()
const emit = defineEmits<{ search: [data: Record<string, any>] }>()

const defaultFields: FormField[] = [
  { prop: 'keyword', label: '关键字', type: 'input' },
  {
    prop: 'status', label: '状态', type: 'select',
    options: [{ label: '启用', value: 1 }, { label: '停用', value: 0 }],
  },
]

const { model, fields, formRef, getValues, resetModel } = useSchemaForm(props.fields ?? defaultFields)

const search = () => emit('search', getValues())

const reset = () => {
  resetModel()
  search()
}
</script>

<template>
  <div class="query-bar">
    <SchemaForm ref="formRef" :model="model" :fields="fields">
      <template v-for="(_, name) in $slots" #[name]="scope">
        <slot :name="name" v-bind="scope" />
      </template>
    </SchemaForm>
    <el-button type="primary" @click="search">查询</el-button>
    <el-button @click="reset">重置</el-button>
  </div>
</template>