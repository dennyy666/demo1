<template>
  <div class="form1-page">
    <el-card class="demo-card" shadow="never">
      <template #header>
        <div class="card-header">
          <span class="title">弹窗表单示例</span>
          <div>
            <el-button type="primary" @click="openAddDialog">新增</el-button>
            <el-button @click="openEditDialog">编辑</el-button>
          </div>
        </div>
      </template>
      <p class="tips">点击“新增”打开空表单，点击“编辑”回显写死的示例数据。</p>
    </el-card>

    <el-dialog
      v-model="dialogVisible"
      :title="dialogTitle"
      width="500px"
      top="10vh"
      :close-on-click-modal="false"
      destroy-on-close
      @closed="handleDialogClosed"
    >
      <el-form
        ref="ruleFormRef"
        :model="form"
        :rules="rules"
        label-width="90px"
        label-position="right"
        status-icon
        class="hero-form"
      >
        <el-form-item label="姓名" prop="name">
          <el-input v-model="form.name" placeholder="请输入姓名" maxlength="4" clearable />
        </el-form-item>
        <el-form-item label="手机号" prop="mobile">
          <el-input v-model="form.mobile" placeholder="请输入手机号" maxlength="11" clearable />
        </el-form-item>
        <el-form-item label="角色" prop="role">
          <el-select v-model="form.role" placeholder="请选择角色" clearable>
            <el-option
              v-for="item in roleType"
              :key="item.value"
              :label="item.label"
              :value="String(item.value)"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="位置" prop="position">
          <el-select v-model="form.position" placeholder="请选择位置" clearable>
            <el-option
              v-for="item in positionType"
              :key="item.value"
              :label="item.label"
              :value="String(item.value)"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-radio-group v-model="form.status">
            <el-radio value="1">启用</el-radio>
            <el-radio value="0">禁用</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input
            v-model="form.remark"
            type="textarea"
            :rows="3"
            maxlength="25"
            placeholder="请输入备注"
          />
        </el-form-item>
      </el-form>

      <template #footer>
        <div class="dialog-footer">
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" @click="submitForm(ruleFormRef)">确定</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ElMessage } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'

interface SelectOption {
  label: string
  value: number
}

interface HeroForm {
  name: string
  mobile: string
  role: string
  position: string
  status: string
  remark: string
}

// ========== 下拉选项 ==========
const roleType: SelectOption[] = [
  { label: '剑士', value: 1 },
  { label: '射手', value: 2 },
  { label: '坦克', value: 3 },
  { label: '法师', value: 4 },
]

const positionType: SelectOption[] = [
  { label: '上单', value: 1 },
  { label: '中单', value: 2 },
  { label: '打野', value: 3 },
  { label: 'ADC', value: 4 },
  { label: '辅助', value: 5 },
]

// ========== 弹窗与表单状态 ==========
const ruleFormRef = ref<FormInstance>()
const dialogVisible = ref(false)
const isEditMode = ref(false)

const dialogTitle = computed(() => (isEditMode.value ? '编辑英雄' : '新增英雄'))

const createForm = (): HeroForm => ({
  name: '',
  mobile: '',
  role: '',
  position: '',
  status: '1', // 默认启用
  remark: '',
})

const form = reactive<HeroForm>(createForm())

// ========== 校验规则 ==========
const rules: FormRules = {
  name: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
  mobile: [
    { required: true, message: '请输入手机号', trigger: 'blur' },
    { pattern: /^\d{11}$/, message: '手机号必须为11位数字', trigger: 'blur' },
  ],
  role: [{ required: true, message: '请选择角色', trigger: 'blur' }],
  position: [{ required: true, message: '请选择位置', trigger: 'blur' }],
  status: [{ required: true, message: '请选择状态', trigger: 'change' }],
  remark: [{ required: true, message: '请输入备注', trigger: 'blur' }],
}

// ========== 新增/编辑 ==========
// 点击新增：清空表单并打开弹窗
const openAddDialog = () => {
  isEditMode.value = false
  Object.assign(form, createForm())
  dialogVisible.value = true
}

// 点击编辑：回显写死的数据
const openEditDialog = () => {
  isEditMode.value = true
  Object.assign(form, {
    name: '李白',
    mobile: '13800138000',
    role: '1',
    position: '2',
    status: '1',
    remark: '十步杀一人',
  })
  dialogVisible.value = true
}

// 提交表单
const submitForm = (formEl: FormInstance | undefined) => {
  if (!formEl) return
  formEl.validate((valid) => {
    if (!valid) return
    const params = { ...form }
    console.log(isEditMode.value ? '编辑提交：' : '新增提交：', params)
    ElMessage.success(isEditMode.value ? '编辑成功' : '新增成功')
    dialogVisible.value = false
  })
}

// 弹窗完全关闭后重置表单与校验状态
const handleDialogClosed = () => {
  ruleFormRef.value?.clearValidate()
  Object.assign(form, createForm())
  isEditMode.value = false
}
</script>

<style scoped lang="less">
.form1-page {
  padding: 20px;
}

.demo-card {
  border: none;
  box-shadow: none;

  .card-header {
    display: flex;
    align-items: center;
    justify-content: space-between;

    .title {
      font-size: 16px;
      font-weight: 600;
      color: #303133;
    }
  }

  .tips {
    margin: 0;
    color: #909399;
    font-size: 14px;
  }
}

/* 表单整体：固定内容宽度 + 居中，label 和控件天然对齐 */
.hero-form {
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
