// fields/index.ts —— 类型 → 组件 的注册表
import type { Component } from 'vue'
import FieldInput from './FieldInput.vue'
import FieldSelect from './FieldSelect.vue'

const registry: Record<string, Component> = {
  input: FieldInput,
  select: FieldSelect,
}

/** 内核渲染时按 field.type 取组件 */
export const resolveField = (type: string): Component | undefined => registry[type]

/** 新增字段类型只调一次注册，不改 SchemaForm.vue */
export const registerField = (type: string, comp: Component) => {
  registry[type] = comp
}