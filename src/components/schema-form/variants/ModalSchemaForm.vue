<!-- src/components/schema-form/variants/ModalSchemaForm.vue -->
<script setup lang="ts">
import { ref } from 'vue'
import SchemaForm from '../core/SchemaForm.vue'
import { useSchemaForm } from '../core/useSchemaForm'
import type { FormField } from '../core/types'

const props = defineProps<{
  title?: string
  width?: string
  fields: FormField[]
  submitText?: string
  cancelText?: string
  /** 新增时的默认值（open 传入的回填值优先级更高） */
  initialValues?: Record<string, any>
  /**
   * 提交回调。返回 Promise 时，弹窗会在 resolve 后自动关闭；
   * reject 则保持打开并停止 loading。业务侧无需管理 visible / loading。
   * 用法：:on-submit="handleSubmit" 或 @submit="handleSubmit"
   */
  onSubmit?: (values: Record<string, any>) => Promise<void> | void
}>()

const visible = ref(false)
const loading = ref(false)

const { model, fields, formRef, validate, getValues, resetModel } = useSchemaForm(props.fields)

const buildEmptyModel = () => {
  const m: Record<string, any> = {}
  for (const f of props.fields) m[f.prop] = undefined
  return m
}

const open = (data: Record<string, any> = {}) => {
  resetModel({ ...buildEmptyModel(), ...(props.initialValues ?? {}), ...data })
  visible.value = true
}

const close = () => {
  visible.value = false
}

const handleSubmit = async () => {
  try {
    await validate()
  } catch {
    return // 校验失败，保持弹窗打开，错误由 ElFormItem 展示
  }

  loading.value = true
  try {
    await props.onSubmit?.(getValues())
    visible.value = false
  } catch (e) {
    // 业务 onSubmit 抛错：保持打开、停止 loading，错误提示由业务侧负责
    console.error('[ModalSchemaForm] onSubmit error:', e)
  } finally {
    loading.value = false
  }
}

const handleClosed = () => {
  resetModel({ ...buildEmptyModel(), ...(props.initialValues ?? {}) })
  loading.value = false
}
const slots = useSlots()
onMounted(() => {
  console.log('slots:', slots)
})

defineExpose({ open, close, validate, getValues })
</script>

<template>
  <el-dialog
    v-model="visible"
    :title="title ?? '编辑'"
    :width="width ?? '520px'"
    :close-on-click-modal="false"
    destroy-on-close
    append-to-body
    @closed="handleClosed"
  >
    <SchemaForm ref="formRef" :model="model" :fields="fields" class="operation-modal-form">
      <!-- 插槽透传：业务侧通过 #field-[prop] 覆盖任意字段 -->
      <template v-for="(_, name) in $slots" #[name]="scope">
        <slot :name="name" v-bind="scope" />
      </template>
    </SchemaForm>

    <template #footer>
      <el-button @click="close">{{ cancelText ?? '取消' }}</el-button>
      <el-button type="primary" :loading="loading" @click="handleSubmit">
        {{ submitText ?? '确定' }}
      </el-button>
    </template>
  </el-dialog>
</template>

<style scoped lang="less">
/* 表单整体：固定内容宽度 + 居中，label 和控件天然对齐 */
.operation-modal-form {
  width: 340px;
  max-width: 100%;
  margin: 0 auto;
  padding: 4px 0;

  :deep(.el-form-item) {
    margin-bottom: 18px;
  }

  :deep(.el-form-item__label) {
    font-size: 14px;
    font-weight: 500;
    color: #606266;
  }

  :deep(.el-input),
  :deep(.el-select) {
    width: 100%;
  }
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
}
</style>