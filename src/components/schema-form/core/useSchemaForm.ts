// useSchemaForm.ts
import { reactive, ref } from 'vue'
import type { FormField } from './types'

export function useSchemaForm(fields: FormField[], initial: Record<string, any> = {}) {
  // 1. 状态：model 和字段元数据
  const model = reactive({ ...initial })
  const fieldList = fields

  // 2. 指向 SchemaForm 组件实例的 ref（由使用方在模板里绑定）
  const formRef = ref()

  // 3. 暴露语义化能力，内部不关心 ElForm 的细节
  const validate = () => formRef.value?.validate()
  const resetFields = () => formRef.value?.resetFields()
  const getValues = () => ({ ...model })
  const setValues = (data: Record<string, any>) => Object.assign(model, data)

  return { model, fields: fieldList, formRef, validate, resetFields, getValues, setValues }
}