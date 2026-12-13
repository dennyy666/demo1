<!-- ModalSchemaForm.vue -->
<script setup lang="ts">
import { ref } from 'vue'
import SchemaForm from '../core/SchemaForm.vue'
import { useSchemaForm } from '../core/useSchemaForm'
import type { FormField } from '../core/types'

// [落地扩展] 支持业务侧注入字段
const props = defineProps<{ fields?: FormField[] }>()
const emit = defineEmits<{ submit: [data: Record<string, any>] }>()

const visible = ref(false)

const defaultFields: FormField[] = [
  { prop: 'name', label: '姓名', type: 'input', rules: [{ required: true, message: '请输入姓名' }] },
]

const { model, fields, formRef, validate, getValues, setValues } = useSchemaForm(props.fields ?? defaultFields)

// 场景外壳：对外只暴露 open，使用方不用管 visible
const open = (data: Record<string, any> = {}) => {
  setValues(data)
  visible.value = true
}

const handleSubmit = async () => {
  await validate()
  emit('submit', getValues())
  visible.value = false
}

defineExpose({ open })
</script>

<template>
  <el-dialog v-model="visible" title="弹窗表单" width="480px">
    <SchemaForm ref="formRef" :model="model" :fields="fields" />
    <template #footer>
      <el-button @click="visible = false">取消</el-button>
      <el-button type="primary" @click="handleSubmit">确定</el-button>
    </template>
  </el-dialog>
</template>