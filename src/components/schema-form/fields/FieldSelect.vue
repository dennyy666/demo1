<!-- src/components/schema-form/fields/FieldSelect.vue -->
<script setup lang="ts">
import type { FormField } from '../core/types'

defineProps<{ field: FormField }>()
const model = defineModel<any>()
</script>

<template>
  <el-select
    v-model="model"
    :placeholder="field.placeholder"
    style="width: 100%"
    v-bind="field.props"
  >
    <el-option
      v-for="opt in field.options"
      :key="opt.value"
      :label="opt.label"
      :value="opt.value"
    />
  </el-select>
</template>