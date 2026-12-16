<!-- src/views/collection/AddCollectionModal.vue -->
<script setup lang="ts">
import { ref } from 'vue'
import { Plus } from '@element-plus/icons-vue'
import { ModalSchemaForm } from '@/components/schema-form'
import { collectionFields } from './schema'

const modalRef = ref<InstanceType<typeof ModalSchemaForm>>()
const emit = defineEmits<{ success: [] }>()

/* 联动数据：收货地址依赖客户，属于业务逻辑，写在业务组件里 */
const receiveAddressList = ref<{ label: string; value: number }[]>([])
const receiveAddressMap: Record<number, { label: string; value: number }[]> = {
  1: [{ label: '北京市海淀区中关村大街1号', value: 201 }, { label: '北京市丰台区南三环西路16号', value: 202 }],
  2: [{ label: '上海市浦东新区世纪大道100号', value: 203 }, { label: '上海市闵行区七宝镇新龙路8号', value: 204 }],
  3: [{ label: '广州市天河区天河路208号', value: 205 }, { label: '深圳市南山区科技园南区9号', value: 206 }],
}

/**
 * 客户变化：清空收货地址、刷新可选列表。
 * model 参数来自插槽作用域，就是内核那份 model 的引用，
 * 直接改它即等价于改表单值——这是业务侧读写表单状态的唯一通道。
 */
const onClientChange = (val: number | undefined, model: Record<string, any>) => {
  model.receiveAddressId = undefined
  receiveAddressList.value = val ? receiveAddressMap[val] ?? [] : []
}

/* 上传：fileList 是业务状态，不属于 form model，不参与校验和提交组装 */
const fileList = ref<any[]>([])

const onSubmit = async (values: Record<string, any>) => {
  const params = {
    ...values,
    voucherUrl: fileList.value[0]?.url ?? '',
  }
  // await saveApi(params) // 业务接口
  emit('success')
}

const open = (row?: Record<string, any>) => {
  fileList.value = row?.voucherUrl ? [{ url: row.voucherUrl }] : []
  // 编辑回填：预先把收货地址列表带出来，否则回显的 id 没有对应 option
  const clientId = row?.clientId
  receiveAddressList.value = clientId ? receiveAddressMap[clientId] ?? [] : []
  modalRef.value?.open(row)
}

defineExpose({ open })
</script>

<template>
  <ModalSchemaForm
    ref="modalRef"
    title="新增收款"
    width="600px"
    :fields="collectionFields"
    :on-submit="onSubmit"
  >
    <!-- 联动字段 A：客户。虽然它是普通 select，但有联动语义，走插槽 -->
    <template #field-clientId="{ field, model }">
      <el-select
        v-model="model[field.prop]"
        filterable
        clearable
        placeholder="请选择客户"
        style="width: 100%"
        @change="(val) => onClientChange(val, model)"
      >
        <el-option
          v-for="opt in field.options"
          :key="opt.value"
          :label="opt.label"
          :value="opt.value"
        />
      </el-select>
    </template>

    <!-- 联动字段 B：收货地址。选项依赖 clientId -->
    <template #field-receiveAddressId="{ field, model }">
      <el-select
        v-model="model[field.prop]"
        filterable
        clearable
        placeholder="请选择收货地址"
        style="width: 100%"
      >
        <el-option
          v-for="item in receiveAddressList"
          :key="item.value"
          :label="item.label"
          :value="item.value"
        />
      </el-select>
    </template>

    <!-- 上传字段：业务自己管 fileList -->
    <template #field-voucherUrl>
      <el-upload
        v-model:file-list="fileList"
        action="#"
        list-type="picture-card"
        accept="image/*"
        :auto-upload="false"
        :limit="1"
        :class="{ 'hide-upload-trigger': fileList.length >= 1 }"
      >
        <el-icon><Plus /></el-icon>
      </el-upload>
    </template>
  </ModalSchemaForm>
</template>
<style scoped>
.collection-manage {
  padding: 20px;
}

/* 已上传 1 张时隐藏上传按钮 */
.hide-upload-trigger :deep(.el-upload--picture-card) {
  display: none;
}
</style>