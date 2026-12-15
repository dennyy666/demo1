<template>
  <div>
    <el-button type="primary" @click="openAddDialog">新增</el-button>
    <el-button @click="openEditDialog">编辑</el-button>
  </div>
  <ModalSchemaForm
    ref="modalRef"
    title="新增英雄"
    width="500px"
    :fields="heroFields"
    :on-submit="onSubmit"
  >
  </ModalSchemaForm>

</template>
<script setup lang="ts">
import { ModalSchemaForm } from '@/components/schema-form'
import { heroFields } from './hero'

const modalRef = ref<InstanceType<typeof ModalSchemaForm>>()

const openAddDialog = () => {
    open()
}



const open = (row?: Record<string, any>) => {

  modalRef.value?.open(row)
}

// 点击编辑：回显写死的数据
const openEditDialog = () => {
let data = {
    name: '李白',
    mobile: '13800138000',
    role: '1',
    position: '2',
    status: '1',
    remark: '十步杀一人',
  }
modalRef.value?.open(data)
}

const onSubmit = async (values: Record<string, any>) => {
    console.log('提交数据:', values)
    // await saveApi(params) // 业务接口
    // emit('success')

 
}

</script>


<style scoped lang="less">
  
</style>