<template>
  <div class="selling-management">
    <!-- 打开弹窗的按钮 -->
    <el-button type="primary" @click="openAdjustDialog">货款调整</el-button>

    <!-- 货款调整弹窗 -->
    <el-dialog
      v-model="dialogVisible"
      title="货款调整"
      width="600px"
      :close-on-click-modal="false"
      destroy-on-close
      @closed="handleDialogClosed"
    >
      <el-form
        ref="formRef"
        :model="form"
        :rules="rules"
        label-width="150px"
      >
        <!-- 当前货款调整金额 -->
        <el-form-item label="当前货款调整金额">
          <span>{{ globalItem.dailyPaymentChange }}元</span>
        </el-form-item>

        <!-- 货款调整类型 -->
        <el-form-item label="货款调整类型" prop="adjustType">
          <el-radio-group v-model="form.adjustType">
            <el-radio :value="1">上调</el-radio>
            <el-radio :value="2">下调</el-radio>
          </el-radio-group>
        </el-form-item>

        <!-- 货款调整金额 -->
        <el-form-item label="货款调整金额" prop="changedAmount">
          <div class="amount-box">
            <el-input-number
              v-model="form.changedAmount"
              :controls="false"
              :precision="2"
              placeholder="输入货款调整金额"
              style="width: 100%"
            />
            <span class="unit">元</span>
          </div>
        </el-form-item>

        <!-- 备注 -->
        <el-form-item label="备注" prop="remark">
          <el-input
            v-model="form.remark"
            type="textarea"
            :rows="4"
            maxlength="100"
            show-word-limit
            placeholder="请输入调整原因"
          />
        </el-form-item>

        <!-- 附件(选填) -->
        <el-form-item label="附件(选填)" prop="attachments">
          <div class="upload-box">
            <!-- Excel 文件上传，最多 1 个 -->
            <el-upload
              v-model:file-list="fileList"
              action="#"
              accept=".xlsx,.xls"
              :auto-upload="false"
              :limit="1"
              :on-exceed="handleFileExceed"
            >
              <el-button>选择 Excel 文件</el-button>
            </el-upload>

            <!-- 图片上传，最多 3 张 -->
            <el-upload
              v-model:file-list="imgList"
              action="#"
              list-type="picture-card"
              accept="image/*"
              :auto-upload="false"
              :limit="3"
              :class="{ 'hide-upload-trigger': imgList.length >= 3 }"
              :on-exceed="handleImgExceed"
              :on-preview="handlePreview"
            >
              <el-icon><Plus /></el-icon>
            </el-upload>
          </div>
        </el-form-item>
      </el-form>

      <div class="account-tips center">
        上调金额代表货款增加，下调金额代表货款减少，需在提交当天进行审核
      </div>

      <template #footer>
        <el-button type="primary" :loading="confirmLoading" @click="handleSubmit">
          提交审核
        </el-button>
        <el-button @click="dialogVisible = false">取消</el-button>
      </template>
    </el-dialog>

    <!-- 查看大图 -->
    <el-image-viewer
      v-if="showViewer"
      :url-list="previewList"
      @close="showViewer = false"
    />
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import { Plus } from '@element-plus/icons-vue'

/* ------------------------- 假数据（当前行） ------------------------- */
const globalItem = reactive({
  id: 1,
  dailyPaymentChange: 12345.67, // 当前货款调整金额
  mineralId: 1,
  mineralName: '动力煤',
  supplierId: 1,
  supplierName: '北京顺达运输有限公司',
  statisticalDate: '2026-12-13',
  billUserId: 1,
  billUserName: '合作公司A',
  mineralNameAlias: '动力煤',
  supplierKeyId: 1,
  supplierVipId: 1,
  coalManagerId: 1,
  coalManagerName: '上煤经理张三'
})

/* ------------------------- 弹窗状态 ------------------------- */
const dialogVisible = ref(false)
const confirmLoading = ref(false)
const formRef = ref()

const fileList = ref([]) // Excel 附件
const imgList = ref([])  // 图片附件

const showViewer = ref(false)
const previewList = ref([])

const createForm = () => ({
  adjustType: 1,
  changedAmount: null,
  remark: ''
})

const form = reactive(createForm())

/* ------------------------- 校验规则 ------------------------- */
const validateAmount = (rule, value, callback) => {
  if (value === null || value === undefined || value === '') {
    callback(new Error('请输入货款调整金额'))
  } else if (value < 0 || value >= 100000000) {
    callback(new Error('0 ≤ 范围 < 100000000'))
  } else {
    callback()
  }
}

const rules = {
  adjustType: [{ required: true, message: '请选择货款调整类型', trigger: 'change' }],
  changedAmount: [{ required: true, validator: validateAmount, trigger: 'change' }],
  remark: [{ required: true, message: '请输入备注', trigger: 'blur' }]
}

/* ------------------------- 交互逻辑 ------------------------- */
// 打开弹窗
const openAdjustDialog = () => {
  dialogVisible.value = true
}

// Excel 超过 1 个
const handleFileExceed = () => {
  ElMessage.warning('最多只能上传 1 个 Excel 文件')
}

// 图片超过 3 张
const handleImgExceed = () => {
  ElMessage.warning('最多只能上传 3 张图片')
}

// 预览图片
const handlePreview = (file) => {
  previewList.value = [file.url]
  showViewer.value = true
}

// 提交审核
const handleSubmit = () => {
  formRef.value.validate((valid) => {
    if (!valid) return

    confirmLoading.value = true

    const { adjustType, changedAmount, remark } = form

    // 组装附件列表（fileType: 1 文件，2 图片）
    const fileDTOList = [
      ...fileList.value.map(item => ({ fileType: 1, ...item })),
      ...imgList.value.map(item => ({ fileType: 2, ...item }))
    ]

    const params = {
      masterId: globalItem.id || 1,
      changeType: 1,
      changedAmount: adjustType === 1 ? changedAmount : 0 - changedAmount,
      remark,
      mineralId: globalItem.mineralId,
      mineralName: globalItem.mineralName,
      supplierId: globalItem.supplierId,
      supplierName: globalItem.supplierName,
      changeTime: globalItem.statisticalDate,
      billUserId: globalItem.billUserId,
      billUserName: globalItem.billUserName,
      mineralNameAlias: globalItem.mineralNameAlias,
      createUserName: '当前登录人',
      createUserId: 1,
      fileDTOList,
      supplierKeyId: globalItem.supplierKeyId,
      supplierVipId: globalItem.supplierVipId,
      coalManagerId: globalItem.coalManagerId,
      coalManagerName: globalItem.coalManagerName
    }

    console.log('提交参数：', params)

    // 模拟接口
    setTimeout(() => {
      confirmLoading.value = false
      ElMessage.success('提交成功，等待审核')
      dialogVisible.value = false
    }, 800)
  })
}

// 关闭后重置
const handleDialogClosed = () => {
  formRef.value?.clearValidate()
  Object.assign(form, createForm())
  fileList.value = []
  imgList.value = []
  previewList.value = []
}
</script>

<style scoped>
.selling-management {
  padding: 20px;
}

.center {
  text-align: center;
}

.amount-box {
  display: flex;
  align-items: center;
  width: 100%;
}

.unit {
  margin-left: 8px;
  white-space: nowrap;
}

.upload-box {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.account-tips {
  color: #999;
  font-size: 12px;
  margin-top: 4px;
}

/* 图片已上传 3 张时隐藏上传按钮 */
.hide-upload-trigger :deep(.el-upload--picture-card) {
  display: none;
}
</style>
