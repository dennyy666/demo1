import type { FormField } from '@/components/schema-form'

// 业务字段配置跟随 user 模块，不进组件库目录
export const userQueryFields: FormField[] = [
  { prop: 'keyword', label: '关键字', type: 'input', placeholder: '姓名 / 手机号' },
  { prop: 'status', label: '状态', type: 'select',
    options: [{ label: '启用', value: 1 }, { label: '停用', value: 0 }] },
]

export const userFormFields: FormField[] = [
  { prop: 'name', label: '姓名', type: 'input', rules: [{ required: true, message: '请输入姓名' }] },
  { prop: 'city', label: '城市', type: 'select',
    options: [{ label: '北京', value: 'bj' }, { label: '上海', value: 'sh' }] },
]