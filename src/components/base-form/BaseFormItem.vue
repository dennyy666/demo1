<template>
    <el-form-item :label="label" :prop="prop" :required="required" :label-width="labelWidth"
        :show-message="showMessage" :class="['base-form-item', { 'is-readonly': isReadonly }]" :style="itemStyle">
        <template v-if="hasCustomLabel" #label>
            <span class="base-form-item__label">
                <slot name="label">{{ label }}</slot>
                <el-tooltip v-if="help" :content="help" placement="top" :show-after="200">
                    <el-icon class="base-form-item__help" @click.stop>
                        <QuestionFilled />
                    </el-icon>
                </el-tooltip>
            </span>
        </template>

        <div class="base-form-item__control">
            <slot v-if="isReadonly" name="readonly" :value="fieldValue" :text="readonlyText">
                <span class="base-form-item__text" :class="{ 'is-empty': isEmpty }">{{ readonlyText }}</span>
            </slot>
            <slot v-else />
        </div>

        <div v-if="description || $slots.description" class="base-form-item__description">
            <slot name="description">{{ description }}</slot>
        </div>
    </el-form-item>
</template>

<script setup lang="ts">
defineOptions({ name: 'BaseFormItem' })

import { computed, inject, useSlots } from 'vue'
import { QuestionFilled } from '@element-plus/icons-vue'
import { baseFormContextKey } from './context'
import type { BaseFormItemFormatter } from './types'

const props = withDefaults(
    defineProps<{
        /** 字段标签 */
        label?: string
        /** 字段路径，用于校验、重置以及只读态取值 */
        prop?: string | string[]
        /** 是否必填；不传时由校验规则自动决定 */
        required?: boolean
        /** label 宽度，不传时继承 BaseForm */
        labelWidth?: string | number
        /** 是否显示校验错误文案，不传时继承 BaseForm */
        showMessage?: boolean
        /** 帮助提示，显示在 label 右侧 */
        help?: string
        /** 字段说明，显示在控件下方 */
        description?: string
        /** 强制只读展示（BaseForm 只读时无需单独设置） */
        readonly?: boolean
        /** 值为空时的占位文本 */
        emptyText?: string
        /** 只读态文本格式化函数 */
        readonlyFormatter?: BaseFormItemFormatter
        /** 在栅格中占据的列数 */
        span?: number
    }>(),
    {
        required: undefined,
        showMessage: undefined,
        readonly: false,
        emptyText: '-',
        span: 1,
    },
)

const slots = useSlots()
const formContext = inject(baseFormContextKey, undefined)

const hasCustomLabel = computed(() => Boolean(props.help || slots.label))

const isReadonly = computed(() => props.readonly || (formContext?.readonly.value ?? false))

const getByPath = (source: Record<string, unknown>, path: string | string[]): unknown => {
    const keys = Array.isArray(path) ? path : path.split('.')
    return keys.reduce<unknown>((value, key) => {
        if (value == null || typeof value !== 'object') return undefined
        return (value as Record<string, unknown>)[key]
    }, source)
}

const fieldValue = computed(() => {
    if (!props.prop || !formContext?.model) return undefined
    return getByPath(formContext.model, props.prop)
})

const isEmpty = computed(() => {
    const value = fieldValue.value
    return (
        value === undefined ||
        value === null ||
        value === '' ||
        (Array.isArray(value) && value.length === 0)
    )
})

const formatValue = (value: unknown): string => {
    if (value === undefined || value === null || value === '') return props.emptyText
    if (typeof value === 'boolean') return value ? '是' : '否'
    if (typeof value === 'object') return JSON.stringify(value)
    return String(value)
}

const readonlyText = computed(() => {
    if (isEmpty.value) return props.emptyText
    if (props.readonlyFormatter) {
        return props.readonlyFormatter(fieldValue.value, formContext?.model ?? {})
    }
    if (Array.isArray(fieldValue.value)) {
        return (fieldValue.value as unknown[]).map((item) => formatValue(item)).join('、')
    }
    return formatValue(fieldValue.value)
})

const spanValue = computed(() => {
    const maxColumns = formContext?.columns.value ?? props.span
    return Math.max(1, Math.min(props.span, maxColumns))
})

const itemStyle = computed(() => ({
    '--base-form-item-span': String(spanValue.value),
}))
</script>

<style scoped lang="less">
.base-form-item {
    grid-column: span var(--base-form-item-span, 1);
    min-width: 0;
}

.base-form-item__label {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    max-width: 100%;
}

.base-form-item__help {
    color: var(--el-text-color-placeholder);
    cursor: help;
    outline: none;

    &:hover {
        color: var(--el-color-primary);
    }
}

.base-form-item__control {
    width: 100%;
    min-width: 0;
}

.base-form-item__text {
    display: block;
    width: 100%;
    min-height: 32px;
    line-height: 32px;
    color: var(--el-text-color-regular);
    word-break: break-word;

    &.is-empty {
        color: var(--el-text-color-placeholder);
    }
}

.base-form-item__description {
    width: 100%;
    margin-top: 4px;
    font-size: 12px;
    line-height: 1.5;
    color: var(--el-text-color-secondary);
}
</style>
