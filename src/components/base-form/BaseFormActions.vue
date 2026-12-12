<template>
    <div class="base-form-actions" :class="`is-${align}`">
        <el-button v-if="showReset" :disabled="loading" @click="handleReset">
            {{ resetText }}
        </el-button>
        <el-button v-if="showCancel" :disabled="loading" @click="handleCancel">
            {{ cancelText }}
        </el-button>
        <el-button v-if="showSubmit" type="primary" :loading="loading" @click="handleSubmit">
            {{ submitText }}
        </el-button>
    </div>
</template>

<script setup lang="ts">
defineOptions({ name: 'BaseFormActions' })

import { inject } from 'vue'
import { baseFormContextKey } from './context'
import type { BaseFormExpose } from './types'

const props = withDefaults(
    defineProps<{
        /** BaseForm 实例；放在 BaseForm 外部（如 el-dialog footer）时必须传入 */
        form?: BaseFormExpose | null
        /** 提交 loading，提交期间禁用重置与取消 */
        loading?: boolean
        /** 提交按钮文案 */
        submitText?: string
        /** 重置按钮文案 */
        resetText?: string
        /** 取消按钮文案 */
        cancelText?: string
        showSubmit?: boolean
        showReset?: boolean
        showCancel?: boolean
        /** 按钮对齐方式 */
        align?: 'left' | 'center' | 'right'
    }>(),
    {
        form: null,
        loading: false,
        submitText: '提交',
        resetText: '重置',
        cancelText: '取消',
        showSubmit: true,
        showReset: false,
        showCancel: false,
        align: 'right',
    },
)

const emit = defineEmits<{
    /** 校验通过后触发；未绑定表单实例时点击即触发 */
    submit: []
    /** 重置后触发 */
    reset: []
    /** 点击取消触发 */
    cancel: []
}>()

const formContext = inject(baseFormContextKey, undefined)

const resolveForm = () => props.form ?? formContext

const handleSubmit = async () => {
    if (props.loading) return
    const form = resolveForm()
    if (form) {
        const valid = await form.submit()
        if (!valid) return
    }
    emit('submit')
}

const handleReset = () => {
    if (props.loading) return
    resolveForm()?.reset()
    emit('reset')
}

const handleCancel = () => {
    if (props.loading) return
    emit('cancel')
}
</script>

<style scoped lang="less">
.base-form-actions {
    display: flex;
    align-items: center;
    gap: 12px;

    &.is-left {
        justify-content: flex-start;
    }

    &.is-center {
        justify-content: center;
    }

    &.is-right {
        justify-content: flex-end;
    }

    :deep(.el-button + .el-button) {
        margin-left: 0;
    }
}
</style>
