import type { FormInstance } from 'element-plus'

/** 只读态文本格式化函数：把原始值转换成展示文本 */
export type BaseFormItemFormatter = (value: unknown, model: Record<string, unknown>) => string

/** BaseForm 对外暴露的方法集合 */
export interface BaseFormExpose {
  /** 内部 ElForm 实例，用于处理基础组件未覆盖的特殊场景 */
  elForm: FormInstance | undefined
  /** 校验整个表单，返回是否通过（内部已捕获异常，不会 reject） */
  validate: () => Promise<boolean>
  /** 校验指定字段，返回是否通过（内部已捕获异常，不会 reject） */
  validateField: (fields: string | string[]) => Promise<boolean>
  /** 重置指定字段到初始值，并清除校验状态 */
  resetFields: (fields?: string | string[]) => void
  /** 清除指定字段的校验状态 */
  clearValidate: (fields?: string | string[]) => void
  /** 滚动到指定字段 */
  scrollToField: (field: string | string[]) => void
  /** 聚焦第一个校验失败的字段，返回是否找到可聚焦元素 */
  focusFirstError: () => boolean
  /** 校验表单；失败时滚动并聚焦第一个错误字段，通过返回 true */
  submit: () => Promise<boolean>
  /** resetFields 的别名 */
  reset: () => void
  /** 获取当前表单数据（即 BaseForm 的 model） */
  getModel: () => Record<string, unknown>
}
