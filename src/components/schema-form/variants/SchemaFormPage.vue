<!-- src/components/schema-form/variants/SchemaFormPage.vue -->
<script setup lang="ts">
import SchemaForm from '../core/SchemaForm.vue'
import { useSchemaForm } from '../core/useSchemaForm'
import type { FormField } from '../core/types'

const props = defineProps<{ fields?: FormField[] }>()

const defaultFields: FormField[] = [
  { prop: 'name', label: '姓名', type: 'input', rules: [{ required: true, message: '请输入姓名' }] },
  {
    prop: 'city', label: '城市', type: 'select',
    options: [{ label: '北京', value: 'bj' }, { label: '上海', value: 'sh' }],
  },
]

const { model, fields, formRef, validate, getValues } = useSchemaForm(props.fields ?? defaultFields)

const submit = async () => {
  await validate()
  console.log('提交', getValues())
}
</script>

<template>
  <div>
    <SchemaForm ref="formRef" :model="model" :fields="fields">
      <template v-for="(_, name) in $slots" #[name]="scope">
        <slot :name="name" v-bind="scope" />
      </template>
    </SchemaForm>
    <el-button type="primary" @click="submit">提交</el-button>
  </div>
</template>