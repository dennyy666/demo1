<!-- src/components/schema-form/fields/FieldDatePicker.vue -->
<script setup lang="ts">
import type { FormField } from '../core/types'

defineProps<{ field: FormField }>()
const model = defineModel<any>()
</script>

<template>
  <el-date-picker
    v-model="model"
    :placeholder="field.placeholder"
    style="width: 100%"
    v-bind="field.props"
  />
</template>