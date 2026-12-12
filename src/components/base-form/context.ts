import type { ComputedRef, InjectionKey } from 'vue'

/** BaseForm 向内部 BaseFormItem / BaseFormActions 提供的上下文 */
export interface BaseFormContext {
  /** 表单绑定的数据模型，只读展示时用于取值 */
  model: Record<string, unknown>
  /** 当前配置的列数，用于约束表单项跨列数 */
  columns: ComputedRef<number>
  /** 整表只读态 */
  readonly: ComputedRef<boolean>
  /** 整表禁用态 */
  disabled: ComputedRef<boolean>
  /** 触发表单提交（校验通过返回 true） */
  submit: () => Promise<boolean>
  /** 重置表单 */
  reset: () => void
}

export const baseFormContextKey: InjectionKey<BaseFormContext> = Symbol('baseFormContext')
