// src/components/schema-form/fields/index.ts
import type { Component } from 'vue'
import FieldInput from './FieldInput.vue'
import FieldSelect from './FieldSelect.vue'
import FieldDatePicker from './FieldDatePicker.vue'
import FieldTextarea from './FieldTextarea.vue'
import FieldRadio from './FieldRadio.vue'

const registry: Record<string, Component> = {
  input: FieldInput,
  select: FieldSelect,
  'date-picker': FieldDatePicker,
  textarea: FieldTextarea,
  radio: FieldRadio,
}

export const resolveField = (type: string): Component | undefined => registry[type]

export const registerField = (type: string, comp: Component) => {
  registry[type] = comp
}