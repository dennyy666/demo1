// src/components/schema-form/core/types.ts
export type FieldType =
  | 'input'
  | 'select'
  | 'date-picker'
  | 'textarea'
  | 'radio'

export interface FormField {
  /** 字段名，同时用作 ElFormItem 的 prop */
  prop: string
  /** 标签文字 */
  label: string
  /** 字段类型，决定用哪个字段组件渲染 */
  type: FieldType
  /** 校验规则，直接透传给 ElFormItem */
  rules?: any[]
  /** 便捷 placeholder，等价于 props.placeholder；props 优先 */
  placeholder?: string
  /** 透传给底层 Element 组件的原生属性 */
  props?: Record<string, any>
  /** select / radio 的选项 */
  options?: { label: string; value: any }[]
}