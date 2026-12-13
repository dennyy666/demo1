<!-- 业务表单：内部使用通用 ModalSchemaForm，业务侧只声明字段和提交行为 -->
<script setup lang="ts">
import { ref } from 'vue'
import { ModalSchemaForm } from '@/components/schema-form'
import { userFormFields } from './schema'

const modalRef = ref<InstanceType<typeof ModalSchemaForm>>()

const open = (row?: Record<string, any>) => modalRef.value?.open(row)

const onSubmit = (data: Record<string, any>) => {
  // 真实项目：调用保存接口
  console.log('保存', data)
}

defineExpose({ open })
</script>

<template>
  <ModalSchemaForm ref="modalRef" :fields="userFormFields" @submit="onSubmit" />
</template>