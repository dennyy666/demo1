<!-- src/components/schema-form/variants/SchemaFormPage.vue -->
<script setup lang="ts">
import { computed, ref, useSlots } from 'vue'
import SchemaForm from '../core/SchemaForm.vue'
import { useSchemaForm } from '../core/useSchemaForm'
import type { FormField } from '../core/types'

const props = defineProps<{
  fields?: FormField[]
  submitText?: string
  /** 表单初始值；异步数据请用 expose 的 setValues 覆盖 */
  initialValues?: Record<string, any>
  /**
   * 提交回调。返回 Promise 时自动管理 loading：
   * resolve 后结束 loading（表单不清空）；reject 时结束 loading 并保持当前状态。
   * 业务侧无需再手写 loading。
   */
  onSubmit?: (values: Record<string, any>) => Promise<void> | void
}>()

const slots = useSlots()

const defaultFields: FormField[] = [
  { prop: 'name', label: '姓名', type: 'input', rules: [{ required: true, message: '请输入姓名' }] },
  {
    prop: 'city', label: '城市', type: 'select',
    options: [{ label: '北京', value: 'bj' }, { label: '上海', value: 'sh' }],
  },
]

const { model, fields, formRef, validate, getValues, setValues } = useSchemaForm(
  props.fields ?? defaultFields,
  props.initialValues ?? {},
)

// 只透传 field-* 插槽给 SchemaForm，为未来新增 actions 等外部插槽留出空间
const fieldSlotNames = computed(() =>
  Object.keys(slots).filter((name) => name.startsWith('field-')),
)

const loading = ref(false)

const submit = async () => {
  try {
    await validate()
  } catch {
    return // 校验失败，错误由 ElFormItem 展示
  }

  loading.value = true
  try {
    await props.onSubmit?.(getValues())
  } catch (e) {
    console.error('[SchemaFormPage] onSubmit error:', e)
  } finally {
    loading.value = false
  }
}

defineExpose({ validate, getValues, setValues, submit })
</script>

<template>
  <div>
    <SchemaForm ref="formRef" :model="model" :fields="fields">
      <template v-for="name in fieldSlotNames" :key="name" #[name]="scope">
        <slot :name="name" v-bind="scope" />
      </template>
    </SchemaForm>
    <el-button type="primary" :loading="loading" @click="submit">
      {{ submitText ?? '提交' }}
    </el-button>
  </div>
</template>