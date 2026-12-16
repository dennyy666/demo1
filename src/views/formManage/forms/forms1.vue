<!-- src/views/user/form.vue —— SchemaFormPage 验证页 -->
<script setup lang="ts">
import { ref } from 'vue'
import { SchemaFormPage } from '@/components/schema-form'
import type { FormField } from '@/components/schema-form'

const formPageRef = ref<InstanceType<typeof SchemaFormPage>>()

/** 字段配置：age 用 input + pattern，不再用 input-number */
const fields: FormField[] = [
  {
    prop: 'name', label: '姓名', type: 'input',
    rules: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
  },
  {
    prop: 'age', label: '年龄', type: 'input',
    rules: [
      { required: true, message: '请输入年龄', trigger: 'blur' },
      { pattern: /^\d+$/, message: '年龄必须是数字', trigger: 'blur' },
    ],
  },
  {
    prop: 'gender', label: '性别', type: 'radio',
    options: [{ label: '男', value: 1 }, { label: '女', value: 2 }],
    rules: [{ required: true, message: '请选择性别', trigger: 'change' }],
  },
  {
    prop: 'city', label: '城市', type: 'select',
    rules: [{ required: true, message: '请选择城市', trigger: 'change' }],
    options: [{ label: '北京', value: 'bj' }, { label: '上海', value: 'sh' }],
  },
  {
    prop: 'remark', label: '备注', type: 'textarea',
    props: { rows: 3, maxlength: 100, showWordLimit: true },
  },
]

/**
 * initialValues 只在 setup 时读一次：
 * gender 默认选中"男"，用来验证初始化生效；
 * name 留空，方便验证"不填姓名点提交 → 校验失败不 loading"。
 */
const initialValues = { name: '', gender: 1 }

const log = ref<string[]>([])
const pushLog = (msg: string) => {
  log.value.unshift(`${new Date().toLocaleTimeString()} ${msg}`)
}

/** 控制接口是否模拟失败 */
const shouldFail = ref(false)
const toggleFail = () => {
  shouldFail.value = !shouldFail.value
  pushLog(`接口失败模拟：${shouldFail.value ? '开' : '关'}`)
}

const handleSubmit = async (values: Record<string, any>) => {
  pushLog(`接口开始：${JSON.stringify(values)}`)
  await new Promise((resolve) => setTimeout(resolve, 800))
  if (shouldFail.value) {
    pushLog('接口失败（模拟）')
    throw new Error('mock failed')
  }
  pushLog('接口成功')
}

/* ---- 以下通过 ref 演示 defineExpose 暴露的四个方法 ---- */
const fillWithRef = () => {
  formPageRef.value?.setValues({ name: '张三', age: '25', gender: 1, city: 'bj', remark: '测试备注' })
  pushLog('setValues 已填充')
}

const getValuesFromRef = () => {
  pushLog(`getValues：${JSON.stringify(formPageRef.value?.getValues())}`)
}

const validateFromRef = async () => {
  try {
    await formPageRef.value?.validate()
    pushLog('validate：通过')
  } catch {
    pushLog('validate：失败')
  }
}

const triggerSubmit = () => {
  formPageRef.value?.submit()
  pushLog('通过 ref 触发 submit（等价于点击内置提交按钮）')
}
</script>

<template>
  <div style="padding: 16px">
    <h3>SchemaFormPage 验证页</h3>
    <ul style="color: #666; font-size: 13px; line-height: 1.8">
      <li><b>验证 1</b>：性别默认选中"男"（initialValues 初始化生效）</li>
      <li><b>验证 2</b>：城市下拉有"其他"选项（#field-city 插槽覆盖成功）</li>
      <li><b>验证 3</b>：不填姓名点"保存用户" → 红字提示，按钮<b>不</b> loading</li>
      <li><b>验证 4</b>：填完再点"保存用户" → 按钮 loading，0.8s 后结束，日志出现"接口成功"</li>
      <li><b>验证 5</b>：开"接口失败模拟"后提交 → 日志出现"接口失败"，表单值<b>保留</b>，按钮恢复可点</li>
      <li><b>验证 6</b>：外部按钮通过 ref 调 setValues / getValues / validate / submit 全部有效</li>
    </ul>

    <!-- 内置"保存用户"按钮 + 校验/loading 闭环 -->
    <SchemaFormPage
      ref="formPageRef"
      :fields="fields"
      :initial-values="initialValues"
      submit-text="保存用户"
      :on-submit="handleSubmit"
    >
      <!-- 验证 2：覆盖 city，插槽里加一个"其他"选项 -->
      <template #field-city="{ field, model }">
        <el-select
          v-model="model[field.prop]"
          placeholder="自定义城市选择"
          clearable
          style="width: 100%"
        >
          <el-option label="其他" value="other" />
          <el-option
            v-for="opt in field.options"
            :key="opt.value"
            :label="opt.label"
            :value="opt.value"
          />
        </el-select>
      </template>
    </SchemaFormPage>

    <div style="margin-top: 24px; padding-top: 12px; border-top: 1px dashed #ddd">
      <h4>外部操作（通过 ref）</h4>
      <el-button @click="fillWithRef">setValues 填充</el-button>
      <el-button @click="getValuesFromRef">getValues 读值</el-button>
      <el-button @click="validateFromRef">validate 校验</el-button>
      <el-button type="primary" @click="triggerSubmit">submit 触发提交</el-button>
      <el-button type="danger" plain @click="toggleFail">
        接口失败模拟：{{ shouldFail ? '开' : '关' }}
      </el-button>
    </div>

    <div style="margin-top: 16px">
      <h4>行为日志（最新在上）</h4>
      <pre style="background: #f5f5f5; padding: 8px; min-height: 80px">{{
        log.join('\n') || '（空）'
      }}</pre>
    </div>
  </div>
</template>
