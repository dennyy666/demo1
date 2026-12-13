// types.ts
export interface FormField {
  prop: string
  label: string
  type: 'input' | 'select'
  placeholder?: string
  options?: { label: string; value: any }[]   // select 用
  rules?: any[]                                // ElForm 的 rules 结构
}