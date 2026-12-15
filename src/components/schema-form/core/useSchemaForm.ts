// src/components/schema-form/core/useSchemaForm.ts
import { reactive, ref } from 'vue'
import type { FormField } from './types'

export function useSchemaForm(fields: FormField[], initial: Record<string, any> = {}) {
  const model = reactive<Record<string, any>>({ ...initial })
  const fieldList = fields
  const formRef = ref()

  const validate = () => formRef.value?.validate()
  const resetFields = () => formRef.value?.resetFields()
  const getValues = () => ({ ...model })
  const setValues = (data: Record<string, any>) => Object.assign(model, data)

  /**
   * 显式重置 model 到指定初始值，不依赖 ElForm 的 resetFields 行为。
   * 弹窗场景：open 时回填过，resetFields 会重置到"首次挂载值"而不是空表单，
   * 所以弹窗变体用 resetModel 替代。
   */
  const resetModel = (nextInitial: Record<string, any> = initial) => {
    for (const f of fieldList) {
      model[f.prop] = undefined
    }
    Object.assign(model, nextInitial)
    formRef.value?.clearValidate()
  }

  return {
    model,
    fields: fieldList,
    formRef,
    validate,
    resetFields,
    resetModel,
    getValues,
    setValues,
  }
}