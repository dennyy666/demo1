// src/views/collection/schema.ts
import type { FormField } from '@/components/schema-form'

export const heroFields: FormField[] = [
    {
        prop:'name', label:'姓名', type:'input',
        rules:[{ required:true, message:'请输入姓名', trigger:'blur' }]
    },
    {
        prop:'mobile', label:'手机号', type:'input',
        rules:[{ required:true, message:'请输入手机号', trigger:'blur' }]
    },
    {
        prop:'role', label:'角色', type:'select',
        rules:[{ required:true, message:'请选择角色', trigger:'blur' }],
            options: [
                { label: '剑士', value: 1 },
                { label: '射手', value: 2 },
                { label: '坦克', value: 3 },
                { label: '法师', value: 4 },
            ],
    },
    {
        prop:'position', label:'位置', type:'select',
        rules:[{ required:true, message:'请选择位置', trigger:'blur' }],
            options: [
                { label: '上单', value: 1 },
                { label: '中单', value: 2 },
                { label: '打野', value: 3 },
                { label: 'ADC', value: 4 },
                { label: '辅助', value: 5 },
            ],
    },
    {
        prop:'status', label:'状态', type:'radio',
        rules:[{ required:true, message:'请选择状态', trigger:'change' }],
        options: [
            { label: '启用', value: '1' },
            { label: '禁用', value: '0' },
        ],
    },
    {
        prop:'remark', label:'备注', type:'textarea',
        rules:[{ required:true, message:'请输入备注', trigger:'blur' }]
    },



]