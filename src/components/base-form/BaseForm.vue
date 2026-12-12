<template>
    <el-form ref="formRef" class="base-form" :class="{ 'is-responsive': responsive }" :model="model"
        :rules="mergedRules" :label-width="labelWidth" :label-position="labelPosition" :disabled="disabled"
        :size="size" :status-icon="statusIcon" :show-message="showMessage"
        :validate-on-rule-change="validateOnRuleChange" :scroll-to-error="scrollToError">
        <div class="base-form__grid" :style="gridStyle">
            <slot />
        </div>
    </el-form>
</template>

<script setup lang="ts">
defineOptions({ name: 'BaseForm' })

import { computed, nextTick, provide, ref } from 'vue'
import type { FormInstance, FormItemRule, FormRules } from 'element-plus'
import { baseFormContextKey } from './context'
import type { BaseFormExpose } from './types'

type ValidateTrigger = 'blur' | 'change'

const props = withDefaults(
    defineProps<{
        /** 表单数据模型（必填） */
        model: Record<string, unknown>
        /** 校验规则；规则中未声明 trigger 时使用 validateTrigger 补齐 */
        rules?: FormRules
        /** 统一 label 宽度，透传给 ElForm */
        labelWidth?: string | number
        /** label 位置 */
        labelPosition?: 'left' | 'right' | 'top'
        /** 栅格列数，默认 1 列 */
        columns?: number
        /** 列间距，数字按 px 处理 */
        columnGap?: string | number
        /** 行间距，数字按 px 处理 */
        rowGap?: string | number
        /** 容器宽度不足时是否自动折叠为单列 */
        responsive?: boolean
        /** 整表禁用态，透传给 ElForm */
        disabled?: boolean
        /** 整表只读态，内部表单项统一渲染为文本 */
        readonly?: boolean
        /** 控件尺寸 */
        size?: '' | 'default' | 'large' | 'small'
        /** 是否显示校验状态图标 */
        statusIcon?: boolean
        /** 是否显示校验错误文案 */
        showMessage?: boolean
        /** 规则未声明 trigger 时统一使用的触发时机 */
        validateTrigger?: ValidateTrigger | ValidateTrigger[]
        /** 校验失败时是否滚动到第一个错误字段 */
        scrollToError?: boolean
        /** 规则变化时是否重新校验 */
        validateOnRuleChange?: boolean
    }>(),
    {
        labelWidth: '100px',
        labelPosition: 'right',
        columns: 1,
        columnGap: 24,
        rowGap: 20,
        responsive: true,
        disabled: false,
        readonly: false,
        size: 'default',
        statusIcon: true,
        showMessage: true,
        validateTrigger: 'blur',
        scrollToError: true,
        validateOnRuleChange: true,
    },
)

const formRef = ref<FormInstance>()

const currentColumns = computed(() => Math.max(1, Math.floor(props.columns)))

const isReadonly = computed(() => props.readonly)
const isDisabled = computed(() => props.disabled)

const toCssSize = (value: string | number) => (typeof value === 'number' ? `${value}px` : value)

const gridStyle = computed(() => ({
    '--base-form-columns': String(currentColumns.value),
    '--base-form-column-gap': toCssSize(props.columnGap),
    '--base-form-row-gap': toCssSize(props.rowGap),
}))

// ========== 校验规则归一化 ==========
// 仅补齐缺失的 trigger，不改变规则内容，也不内置任何业务规则
const RULE_KEYS = [
    'required',
    'type',
    'pattern',
    'validator',
    'asyncValidator',
    'min',
    'max',
    'len',
    'whitespace',
    'enum',
    'message',
    'transform',
]

const isRuleObject = (value: unknown): value is FormItemRule => {
    if (!value || typeof value !== 'object' || Array.isArray(value)) return false
    return RULE_KEYS.some((key) => key in value)
}

const normalizeRule = (rule: FormItemRule): FormItemRule =>
    rule.trigger === undefined ? { ...rule, trigger: props.validateTrigger } : rule

const normalizeRules = (rules: FormRules | undefined): FormRules | undefined => {
    if (!rules || !props.validateTrigger) return rules
    const normalized: Record<string, unknown> = {}
    for (const key of Object.keys(rules)) {
        const value = (rules as Record<string, unknown>)[key]
        if (Array.isArray(value)) {
            normalized[key] = value.map((rule) => (isRuleObject(rule) ? normalizeRule(rule) : rule))
        } else if (isRuleObject(value)) {
            normalized[key] = normalizeRule(value)
        } else if (value && typeof value === 'object') {
            // 兼容嵌套路径规则（如 { user: { name: [...] } }）
            normalized[key] = normalizeRules(value as FormRules)
        } else {
            normalized[key] = value
        }
    }
    return normalized as unknown as FormRules
}

const mergedRules = computed(() => normalizeRules(props.rules))

// ========== 校验与交互 ==========
const validate = async (): Promise<boolean> => {
    if (!formRef.value) return false
    try {
        return await formRef.value.validate()
    } catch {
        return false
    }
}

const validateField = async (fields: string | string[]): Promise<boolean> => {
    if (!formRef.value) return false
    try {
        return await formRef.value.validateField(fields)
    } catch {
        return false
    }
}

const resetFields = (fields?: string | string[]) => {
    formRef.value?.resetFields(fields)
}

const clearValidate = (fields?: string | string[]) => {
    formRef.value?.clearValidate(fields)
}

const scrollToField = (field: string | string[]) => {
    formRef.value?.scrollToField(field)
}

/** 第一个错误字段中的可聚焦控件选择器 */
const FOCUSABLE_SELECTOR = [
    'input:not([type="hidden"]):not([disabled])',
    'textarea:not([disabled])',
].join(',')

const focusFirstError = (): boolean => {
    const root = formRef.value?.$el as HTMLElement | undefined
    if (!root) return false
    const errorItem = root.querySelector<HTMLElement>('.el-form-item.is-error')
    if (!errorItem) return false

    const candidates = Array.from(errorItem.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR))
    // 单选/复选等没有可见 input 时，兜底聚焦字段容器，保证仍能定位到错误字段
    const target =
        candidates.find((el) => el.getClientRects().length > 0) ??
        errorItem.querySelector<HTMLElement>('.el-form-item__content')
    if (!target) return false

    if (!target.hasAttribute('tabindex')) {
        target.setAttribute('tabindex', '-1')
    }
    target.focus()
    return document.activeElement === target
}

const submit = async (): Promise<boolean> => {
    const valid = await validate()
    if (!valid) {
        // 等待错误状态渲染后再聚焦
        await nextTick()
        focusFirstError()
    }
    return valid
}

const reset = () => {
    formRef.value?.resetFields()
    formRef.value?.clearValidate()
}

const getModel = () => props.model

provide(baseFormContextKey, {
    // 使用 getter，父组件整体替换 model 时内部取值仍能跟随
    get model() {
        return props.model
    },
    columns: currentColumns,
    readonly: isReadonly,
    disabled: isDisabled,
    submit,
    reset,
})

defineExpose({
    get elForm() {
        return formRef.value
    },
    validate,
    validateField,
    resetFields,
    clearValidate,
    scrollToField,
    focusFirstError,
    submit,
    reset,
    getModel,
} satisfies BaseFormExpose)
</script>

<style scoped lang="less">
.base-form {
    /* 以容器宽度（而非视口宽度）作为响应式断点，弹窗内同样生效 */
    container-type: inline-size;

    :deep(.el-form-item) {
        /* 间距统一交给栅格 gap，避免行距叠加 */
        margin-bottom: 0;
    }

    :deep(.el-form-item__label) {
        font-size: 14px;
        font-weight: 500;
        color: var(--el-text-color-regular);
    }
}

.base-form__grid {
    display: grid;
    grid-template-columns: repeat(var(--base-form-columns, 1), minmax(0, 1fr));
    column-gap: var(--base-form-column-gap, 24px);
    row-gap: var(--base-form-row-gap, 20px);
}

@container (max-width: 640px) {
    .base-form.is-responsive .base-form__grid {
        grid-template-columns: minmax(0, 1fr);
    }

    .base-form.is-responsive .base-form__grid > :deep(.base-form-item) {
        grid-column: 1 / -1;
    }
}
</style>
