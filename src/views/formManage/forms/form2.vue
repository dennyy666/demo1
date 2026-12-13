<template>
  <div class="collection-manage">
    <!-- 打开弹窗的按钮 -->
    <el-button type="primary" @click="openAddDialog">新增收款</el-button>

    <!-- 新增收款弹窗 -->
    <el-dialog
      v-model="dialogVisible"
      title="新增收款"
      width="600px"
      :close-on-click-modal="false"
      destroy-on-close
      @closed="handleDialogClosed"
    >
      <el-form
        ref="formRef"
        :model="form"
        :rules="rules"
        label-width="110px"
      >
        <!-- 客户 -->
        <el-form-item label="客户" prop="clientId">
          <el-select
            v-model="form.clientId"
            filterable
            clearable
            placeholder="请选择客户"
            style="width: 100%"
            @change="onCustomerChange"
          >
            <el-option
              v-for="item in customerList"
              :key="item.id"
              :label="item.supplierName"
              :value="item.id"
            />
          </el-select>
        </el-form-item>

        <!-- 收款金额 -->
        <el-form-item label="收款金额(元)" prop="gatheringAmount">
          <el-input-number
            v-model="form.gatheringAmount"
            :precision="2"
            :min="0"
            :controls="false"
            placeholder="输入收款金额(元)"
            style="width: 100%"
          />
        </el-form-item>

        <!-- 发货地址 -->
        <el-form-item label="发货地址" prop="sendAddressId">
          <el-select
            v-model="form.sendAddressId"
            filterable
            clearable
            placeholder="请选择发货地址"
            style="width: 100%"
          >
            <el-option
              v-for="item in sendAddressList"
              :key="item.id"
              :label="item.address"
              :value="item.id"
            />
          </el-select>
        </el-form-item>

        <!-- 收货地址 -->
        <el-form-item label="收货地址" prop="receiveAddressId">
          <el-select
            v-model="form.receiveAddressId"
            filterable
            clearable
            placeholder="请选择收货地址"
            style="width: 100%"
          >
            <el-option
              v-for="item in receiveAddressList"
              :key="item.id"
              :label="item.address"
              :value="item.id"
            />
          </el-select>
        </el-form-item>

        <!-- 收款日期 -->
        <el-form-item label="收款日期" prop="gatheringTime">
          <el-date-picker
            v-model="form.gatheringTime"
            type="datetime"
            placeholder="请选择收款日期"
            format="YYYY-MM-DD HH:mm:ss"
            value-format="YYYY-MM-DD HH:mm:ss"
            style="width: 100%"
          />
        </el-form-item>

        <!-- 摘要 -->
        <el-form-item label="摘要" prop="remark">
          <el-input
            v-model="form.remark"
            type="textarea"
            :rows="4"
            maxlength="50"
            show-word-limit
            placeholder="请输入摘要"
          />
        </el-form-item>

        <!-- 收款凭证 -->
        <el-form-item label="收款凭证" prop="voucherUrl">
          <el-upload
            v-model:file-list="fileList"
            action="#"
            list-type="picture-card"
            accept="image/*"
            :auto-upload="false"
            :limit="1"
            :class="{ 'hide-upload-trigger': fileList.length >= 1 }"
            :on-exceed="handleExceed"
            :on-preview="handlePreview"
          >
            <el-icon><Plus /></el-icon>
          </el-upload>
        </el-form-item>
      </el-form>

      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="confirmLoading" @click="handleSubmit">
          确定
        </el-button>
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

/* ------------------------- 假数据 ------------------------- */
const customerList = ref([
  { id: 1, supplierName: '北京顺达运输有限公司' },
  { id: 2, supplierName: '上海远洋物流有限公司' },
  { id: 3, supplierName: '广州南方贸易有限公司' }
])

const sendAddressList = ref([
  { id: 101, address: '北京市朝阳区建国路88号仓库' },
  { id: 102, address: '天津市滨海新区港城大道1号' },
  { id: 103, address: '河北省石家庄市桥西区槐安路66号' }
])

// 收货地址按客户区分
const receiveAddressMap = {
  1: [
    { id: 201, address: '北京市海淀区中关村大街1号' },
    { id: 202, address: '北京市丰台区南三环西路16号' }
  ],
  2: [
    { id: 203, address: '上海市浦东新区世纪大道100号' },
    { id: 204, address: '上海市闵行区七宝镇新龙路8号' }
  ],
  3: [
    { id: 205, address: '广州市天河区天河路208号' },
    { id: 206, address: '深圳市南山区科技园南区9号' }
  ]
}

/* ------------------------- 弹窗状态 ------------------------- */
const dialogVisible = ref(false)
const confirmLoading = ref(false)
const formRef = ref()

const receiveAddressList = ref([])
const fileList = ref([])

const showViewer = ref(false)
const previewList = ref([])

const createForm = () => ({
  clientId: null,
  gatheringAmount: null,
  sendAddressId: null,
  receiveAddressId: null,
  gatheringTime: '',
  remark: '',
  voucherUrl: ''
})

const form = reactive(createForm())

/* ------------------------- 校验规则 ------------------------- */
const rules = {
  clientId: [{ required: true, message: '请选择客户', trigger: 'change' }],
  gatheringAmount: [{ required: true, message: '请输入收款金额(元)', trigger: 'change' }],
  receiveAddressId: [{ required: true, message: '请选择收货地址', trigger: 'change' }]
}

/* ------------------------- 交互逻辑 ------------------------- */
// 打开弹窗
const openAddDialog = () => {
  dialogVisible.value = true
}

// 切换客户：清空并重新加载收货地址
const onCustomerChange = (val) => {
  form.receiveAddressId = null
  receiveAddressList.value = val ? receiveAddressMap[val] || [] : []
}

// 上传超限
const handleExceed = () => {
  ElMessage.warning('最多只能上传 1 张收款凭证')
}

// 预览图片
const handlePreview = (file) => {
  previewList.value = [file.url]
  showViewer.value = true
}

// 提交
const handleSubmit = () => {
  formRef.value.validate((valid) => {
    if (!valid) return

    confirmLoading.value = true

    const params = {
      ...form,
      voucherUrl: fileList.value.length ? fileList.value[0].url : ''
    }
    console.log('提交参数：', params)

    // 模拟接口请求
    setTimeout(() => {
      confirmLoading.value = false
      ElMessage.success('添加成功')
      dialogVisible.value = false
    }, 800)
  })
}

// 弹窗关闭后重置
const handleDialogClosed = () => {
  formRef.value?.clearValidate()
  Object.assign(form, createForm())
  fileList.value = []
  receiveAddressList.value = []
  previewList.value = []
}
</script>

<style scoped>
.collection-manage {
  padding: 20px;
}

/* 已上传 1 张时隐藏上传按钮 */
.hide-upload-trigger :deep(.el-upload--picture-card) {
  display: none;
}
</style>
