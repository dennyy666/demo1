<!-- src/components/schema-form/core/SchemaForm.vue -->
<script setup lang="ts">
import { ref, useSlots } from 'vue'
import type { FormField } from './types'
import { resolveField } from '../fields'

const props = defineProps<{
  model: Record<string, any>
  fields: FormField[]
}>()

const slots = useSlots()
const elFormRef = ref()

const hasFieldSlot = (prop: string) => !!slots[`field-${prop}`]

const validate = () => elFormRef.value.validate()
const resetFields = () => elFormRef.value.resetFields()
const clearValidate = () => elFormRef.value.clearValidate()

defineExpose({ validate, resetFields, clearValidate })
</script>

<template>
  <el-form ref="elFormRef" :model="model" label-width="100px">
    <el-form-item
      v-for="field in fields"
      :key="field.prop"
      :prop="field.prop"
      :label="field.label"
      :rules="field.rules"
    >
      <!-- 逃生舱：业务侧用 #field-[prop] 覆盖任意字段的内容渲染 -->
      <slot
        v-if="hasFieldSlot(field.prop)"
        :name="`field-${field.prop}`"
        :field="field"
        :model="model"
      />
      <!-- 常规：走注册表按 field.type 渲染 -->
      <component
        v-else
        :is="resolveField(field.type)"
        v-model="model[field.prop]"
        :field="field"
      />
    </el-form-item>
  </el-form>
</template>