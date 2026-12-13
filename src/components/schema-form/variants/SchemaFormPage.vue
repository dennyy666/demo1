<!-- SchemaFormPage.vue -->
<script setup lang="ts">
import SchemaForm from '../core/SchemaForm.vue'
import { useSchemaForm } from '../core/useSchemaForm'
import type { FormField } from '../core/types'

// [落地扩展] 支持业务侧注入字段，未传时用 demo 的内联字段兜底
const props = defineProps<{ fields?: FormField[] }>()

const defaultFields: FormField[] = [
  { prop: 'name', label: '姓名', type: 'input', rules: [{ required: true, message: '请输入姓名' }] },
  { prop: 'city', label: '城市', type: 'select',
    options: [{ label: '北京', value: 'bj' }, { label: '上海', value: 'sh' }] },
]

const { model, fields, formRef, validate, getValues } = useSchemaForm(props.fields ?? defaultFields)

const submit = async () => {
  await validate()
  console.log('提交', getValues())
}
</script>

<template>
  <div>
    <SchemaForm ref="formRef" :model="model" :fields="fields" />
    <el-button type="primary" @click="submit">提交</el-button>
  </div>
</template>