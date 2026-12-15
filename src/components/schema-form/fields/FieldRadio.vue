<!-- src/components/schema-form/fields/FieldRadio.vue -->
<script setup lang="ts">
import type { FormField } from '../core/types'

defineProps<{ field: FormField }>()
const model = defineModel<any>()
</script>

<template>
  <el-radio-group v-model="model" v-bind="field.props">
    <el-radio v-for="opt in field.options" :key="opt.value" :value="opt.value">
      {{ opt.label }}
    </el-radio>
  </el-radio-group>
</template>