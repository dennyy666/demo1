<!-- src/components/schema-form/fields/FieldInput.vue -->
<script setup lang="ts">
import type { FormField } from '../core/types'

defineProps<{ field: FormField }>()
const model = defineModel<any>()
</script>

<template>
  <el-input
    v-model="model"
    :placeholder="field.placeholder"
    v-bind="field.props"
  />
</template>