<!-- FieldInput.vue -->
<script setup lang="ts">
import type { FormField } from '../core/types'

defineProps<{ field: FormField }>()
const model = defineModel<any>()   // Vue 3.4+；低版本改用 modelValue + update:modelValue
</script>

<template>
  <el-input v-model="model" :placeholder="field.placeholder" />
</template>