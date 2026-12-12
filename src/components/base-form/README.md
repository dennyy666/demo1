# BaseForm 基础表单组件

统一后台表单的布局、表单项交互与操作区，不包含任何业务字段、业务字典和业务校验规则。

## 组件组成

| 组件 | 职责 |
| --- | --- |
| `BaseForm` | 表单布局容器：统一 label 宽度、列数、响应式栅格、间距，提供校验/重置/聚焦能力 |
| `BaseFormItem` | 表单项包装：统一样式、必填标识、帮助提示、字段说明、只读展示、空值占位、跨列 |
| `BaseFormActions` | 表单操作区：统一提交/重置/取消按钮位置、提交 loading，并自动触发表单校验 |

```ts
import { BaseForm, BaseFormItem, BaseFormActions } from '@/components/base-form'
import type { BaseFormExpose } from '@/components/base-form'
```

## 基础用法

```vue
<template>
  <BaseForm ref="formRef" :model="form" :rules="rules" label-width="90px">
    <BaseFormItem label="姓名" prop="name">
      <el-input v-model="form.name" placeholder="请输入姓名" />
    </BaseFormItem>

    <BaseFormItem label="手机号" prop="mobile" help="用于接收通知" description="11 位数字">
      <el-input v-model="form.mobile" placeholder="请输入手机号" />
    </BaseFormItem>

    <BaseFormItem label="角色" prop="role" :span="2">
      <el-select v-model="form.role" placeholder="请选择角色">
        <el-option label="剑士" value="1" />
      </el-select>
    </BaseFormItem>
  </BaseForm>

  <BaseFormActions :form="formRef" :loading="submitting" show-reset show-cancel submit-text="确定"
    @submit="handleSubmit" @cancel="visible = false" />
</template>
```

> `BaseFormActions` 放在 `BaseForm` 的默认插槽内时可以省略 `:form`；
> 放在 `el-dialog` 的 `#footer` 等外部位置时，必须通过 `:form` 传入 `BaseForm` 实例，
> 才能复用同一套“校验 → 失败滚动/聚焦 → 校验通过后提交”的流程。

## BaseForm

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `model` | `Record<string, any>` | - | 表单数据模型（必填） |
| `rules` | `FormRules` | - | 校验规则，规则中未声明 `trigger` 时自动补 `validateTrigger` |
| `label-width` | `string \| number` | `'100px'` | 统一 label 宽度 |
| `label-position` | `'left' \| 'right' \| 'top'` | `'right'` | label 位置 |
| `columns` | `number` | `1` | 栅格列数 |
| `column-gap` | `string \| number` | `24` | 列间距，数字按 px 处理 |
| `row-gap` | `string \| number` | `20` | 行间距，数字按 px 处理 |
| `responsive` | `boolean` | `true` | 容器宽度小于 640px 时折叠为单列（容器查询，弹窗内同样生效） |
| `disabled` | `boolean` | `false` | 整表禁用 |
| `readonly` | `boolean` | `false` | 整表只读，所有表单项渲染为文本 |
| `size` | `'' \| 'default' \| 'large' \| 'small'` | `'default'` | 控件尺寸 |
| `status-icon` | `boolean` | `true` | 是否显示校验状态图标 |
| `show-message` | `boolean` | `true` | 是否显示错误文案 |
| `validate-trigger` | `'blur' \| 'change' \| Array` | `'blur'` | 规则未写 `trigger` 时的统一触发方式 |
| `scroll-to-error` | `boolean` | `true` | 校验失败时是否滚动到第一个错误字段 |

### 暴露方法（通过 `ref` 调用）

| 方法 | 说明 |
| --- | --- |
| `validate()` | 校验整个表单，返回 `Promise<boolean>`，不会 reject |
| `validateField(fields)` | 校验指定字段，返回 `Promise<boolean>` |
| `submit()` | 校验表单；失败时滚动并聚焦第一个错误字段，返回 `Promise<boolean>` |
| `resetFields(fields?)` / `reset()` | 重置到初始值并清除校验状态 |
| `clearValidate(fields?)` | 清除校验状态 |
| `scrollToField(field)` | 滚动到指定字段 |
| `focusFirstError()` | 聚焦第一个错误字段 |
| `getModel()` | 获取当前表单数据 |
| `elForm` | 内部 `ElForm` 实例，用于兜底的特殊场景 |

`BaseFormExpose` 可直接用于声明 ref 类型：

```ts
const formRef = ref<BaseFormExpose>()
```

## BaseFormItem

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `label` | `string` | - | 字段标签 |
| `prop` | `string \| string[]` | - | 字段路径，用于校验、重置和只读取值 |
| `required` | `boolean` | 由规则决定 | 强制显示必填星号；不传时沿用 Element Plus 的规则推断 |
| `label-width` | `string \| number` | 继承 `BaseForm` | 单项 label 宽度 |
| `show-message` | `boolean` | 继承 `BaseForm` | 是否显示错误文案 |
| `help` | `string` | - | label 右侧的帮助提示 |
| `description` | `string` | - | 控件下方的字段说明 |
| `readonly` | `boolean` | `false` | 单项只读；`BaseForm` 只读时无需重复设置 |
| `empty-text` | `string` | `'-'` | 只读态空值占位 |
| `readonly-formatter` | `(value, model) => string` | - | 只读态文本格式化，如把字典值转成名称 |
| `span` | `number` | `1` | 跨列数，自动限制不超过 `BaseForm.columns` |

### 只读态

```vue
<!-- 整表只读 -->
<BaseForm :model="detail" readonly>
  <BaseFormItem label="角色" prop="role" :readonly-formatter="formatRole" />
</BaseForm>

<!-- 单项只读 -->
<BaseFormItem label="创建时间" prop="createTime" readonly empty-text="暂无" />
```

### 插槽

| 插槽 | 说明 |
| --- | --- |
| `default` | 表单控件 |
| `label` | 自定义 label 内容 |
| `readonly` | 自定义只读展示，作用域参数为 `{ value, text }` |
| `description` | 自定义字段说明 |

## BaseFormActions

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `form` | `BaseFormExpose \| null` | `null` | 表单实例；不在 `BaseForm` 内部时必须传入 |
| `loading` | `boolean` | `false` | 提交 loading，期间禁用重置/取消 |
| `submit-text` | `string` | `'提交'` | 提交按钮文案 |
| `reset-text` | `string` | `'重置'` | 重置按钮文案 |
| `cancel-text` | `string` | `'取消'` | 取消按钮文案 |
| `show-submit` | `boolean` | `true` | 是否显示提交按钮 |
| `show-reset` | `boolean` | `false` | 是否显示重置按钮 |
| `show-cancel` | `boolean` | `false` | 是否显示取消按钮 |
| `align` | `'left' \| 'center' \| 'right'` | `'right'` | 按钮对齐方式 |

| 事件 | 说明 |
| --- | --- |
| `submit` | 校验通过后触发；未绑定表单实例时点击即触发 |
| `reset` | 重置后触发 |
| `cancel` | 点击取消触发 |

## 边界

- 只提供通用布局与交互能力，不封装业务表单页面。
- 不内置业务字典、业务接口和业务校验规则，业务规则仍由页面通过 `rules` 传入。
- 动态表单能力属于可选项，本目录当前只提供结构化的模板组合方式，不内置字段配置协议。
