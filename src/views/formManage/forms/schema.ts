// src/views/collection/schema.ts
import type { FormField } from '@/components/schema-form'

export const collectionFields: FormField[] = [
  {
    prop: 'clientId', label: '客户', type: 'select',
    rules: [{ required: true, message: '请选择客户', trigger: 'change' }],
    options: [
      { label: '北京顺达运输有限公司', value: 1 },
      { label: '上海远洋物流有限公司', value: 2 },
      { label: '广州南方贸易有限公司', value: 3 },
    ],
  },
  { prop: 'gatheringAmount', label: '收款金额(元)', type: 'input',
    rules: [{ required: true, message: '请输入收款金额(元)', trigger: 'change' }],
    props: { precision: 2, min: 0, controls: false } },
  { prop: 'sendAddressId', label: '发货地址', type: 'select',
    props: { filterable: true, clearable: true },
    options: [
      { label: '北京市朝阳区建国路88号仓库', value: 101 },
      { label: '天津市滨海新区港城大道1号', value: 102 },
    ] },
  // receiveAddressId：有联动，走插槽，schema 里只保留 prop + label
  { prop: 'receiveAddressId', label: '收货地址',type: 'input',
    rules: [{ required: true, message: '请选择收货地址', trigger: 'change' }] },
  { prop: 'gatheringTime', label: '收款日期', type: 'date-picker',
    props: { type: 'datetime', format: 'YYYY-MM-DD HH:mm:ss', valueFormat: 'YYYY-MM-DD HH:mm:ss' } },
  { prop: 'remark', label: '摘要', type: 'textarea',
    props: { rows: 4, maxlength: 50, showWordLimit: true } },
  // voucherUrl：上传，走插槽
  { prop: 'voucherUrl', label: '收款凭证',type: 'input' },
]