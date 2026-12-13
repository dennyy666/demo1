<!-- SchemaForm.vue -->
<script setup lang="ts">
import { ref } from 'vue'
import type { FormField } from './types'

const props = defineProps<{
  model: Record<string, any>
  fields: FormField[]
}>()

const elFormRef = ref()

// 把 ElForm 的方法以同名语义暴露给外部（useSchemaForm 会调到这里）
const validate = () => elFormRef.value.validate()
const resetFields = () => elFormRef.value.resetFields()

defineExpose({ validate, resetFields })
</script>

<template>
  <el-form ref="elFormRef" :model="model" label-width="90px">
    <el-form-item
      v-for="field in fields"
      :key="field.prop"
      :prop="field.prop"
      :label="field.label"
      :rules="field.rules"
    >
      <el-input
        v-if="field.type === 'input'"
        v-model="model[field.prop]"
        :placeholder="field.placeholder"
      />
      <el-select
        v-else-if="field.type === 'select'"
        v-model="model[field.prop]"
        :placeholder="field.placeholder"
      >
        <el-option
          v-for="opt in field.options"
          :key="opt.value"
          :label="opt.label"
          :value="opt.value"
        />
      </el-select>
    </el-form-item>
  </el-form>
</template>