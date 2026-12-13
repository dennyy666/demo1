<!-- AddSamplerModal.vue -->
<template>
  <div class="add-sampler">
    <!-- 1. 激活弹窗的按钮 -->
    <el-button type="primary" @click="addSampler">添加采样人</el-button>

    <!-- 2. 添加采样人弹窗 -->
    <el-dialog
      v-model="visible"
      title="添加采样人"
      width="520px"
      :close-on-click-modal="false"
      append-to-body
      @closed="handleClosed"
    >
      <el-form
        ref="formRef"
        :model="form"
        :rules="rules"
        label-width="100px"
        @submit.prevent
      >
        <el-form-item label="联系人" prop="contactName">
          <el-input
            v-model="form.contactName"
            placeholder="请输入联系人"
            maxlength="15"
            clearable
          />
        </el-form-item>

        <el-form-item label="手机号" prop="contactMobile">
          <el-input
            v-model="form.contactMobile"
            placeholder="请输入手机号"
            maxlength="11"
            clearable
            @input="handleMobileInput"
          />
        </el-form-item>
      </el-form>

      <template #footer>
        <el-button @click="handleCancel">取消</el-button>
        <el-button type="primary" :loading="confirmLoading" @click="handleOk">
          确定
        </el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { ElMessage, type FormInstance, type FormRules } from 'element-plus'

/** 采样人数据结构 */
export interface SamplerItem {
  contactName: string
  contactMobile: string
}

const emit = defineEmits<{
  (e: 'confirm', item: SamplerItem): void
}>()

/** 弹窗显隐 */
const visible = ref(false)
/** 确认按钮 loading（对应原 nzOkLoading） */
const confirmLoading = ref(false)
/** 表单实例 */
const formRef = ref<FormInstance>()

/** 表单数据 */
const form = reactive<SamplerItem>({
  contactName: '',
  contactMobile: '',
})

/** 校验规则 */
const rules = reactive<FormRules>({
  contactName: [{ required: true, message: '请输入联系人', trigger: 'blur' }],
  contactMobile: [
    { required: true, message: '请输入手机号', trigger: 'blur' },
    { pattern: /^1[0-9]{10}$/, message: '手机号格式错误', trigger: 'blur' },
  ],
})

/** 对应原 appInputNumber 指令：只允许输入数字 */
const handleMobileInput = (val: string) => {
  form.contactMobile = (val || '').replace(/\D/g, '').slice(0, 11)
}

/** 打开弹窗（对应原 addSampler） */
const addSampler = () => {
  visible.value = true
}

/** 取消（对应原 addSamplerCancel） */
const handleCancel = () => {
  visible.value = false
}

/** 弹窗关闭动画结束后重置表单（对应原 addSamplerForm.reset()） */
const handleClosed = () => {
  formRef.value?.resetFields()
  form.contactName = ''
  form.contactMobile = ''
  confirmLoading.value = false
}

/** 确认添加（对应原 addSamplerOk） */
const handleOk = async () => {
  if (!formRef.value) return

  confirmLoading.value = true
  try {
    await formRef.value.validate()

    emit('confirm', {
      contactName: form.contactName,
      contactMobile: form.contactMobile,
    })
    ElMessage.success('添加成功')
    visible.value = false
  } catch {
    // 校验不通过，错误提示由 el-form-item 自动展示
  } finally {
    confirmLoading.value = false
  }
}

/** 允许父组件通过 ref 主动打开弹窗 */
defineExpose({ open: addSampler })
</script>

<style scoped>
.add-sampler {
  display: inline-block;
}
</style>