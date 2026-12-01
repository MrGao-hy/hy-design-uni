<template>
    <view class="hy-form-item" :class="[`hy-form-item--${labelPos}`, customClass]" :style="customStyle">
        <view v-if="label" class="hy-form-item__label" :style="labelStyle">
            <text v-if="isRequired" class="hy-form-item__label--required">*</text>
            {{ label }}
        </view>
        <view class="hy-form-item__content">
            <view :class="[formContext?.border.value && 'hy-border__bottom']">
                <slot></slot>
            </view>
            <view v-if="errorMessage" class="hy-form-item__error">
                {{ errorMessage }}
            </view>
        </view>
    </view>
</template>

<script lang="ts">
export default {
    name: 'hy-form-item',
    options: {
        addGlobalClass: true,
        virtualHost: true,
        styleIsolation: 'shared'
    }
}
</script>

<script setup lang="ts">
import { computed, provide, ref } from 'vue'
import type { InjectionKey } from 'vue'
import type { IFormItemEmits, IFormContext, IFormItemExpose, FormValidateTrigger } from './typing'
import { addUnit, useParent } from '../../libs'
import formItemProps from './props'

/**
 * 表单组件子组件，需要搭配hy-form
 * @displayName hy-form-item
 */
defineOptions({})

const props = defineProps(formItemProps)
const emit = defineEmits<IFormItemEmits>()

/** 与 hy-form.vue 内通过 Symbol.for 取同一 symbol，保证 provide/inject 匹配 */
const FORM_KEY: InjectionKey<IFormContext> = Symbol.for('hy-form')

// 注入表单上下文（setup 期同步获取，未包裹 hy-form 时为 null），并向父组件注册自身
const { parent: formContext } = useParent<IFormContext>(FORM_KEY)
const formItem = {
    // 处理子组件事件
    handleChange(value: any) {
        if (props.prop && formContext.value) {
            formContext.value.setFieldValue(props.prop, value)
            validate('change')
        }
        emit('change', value)
    },
    handleBlur(value: any) {
        if (props.prop && formContext.value) {
            validate('blur')
        }
        emit('blur', value)
    }
}
provide('formItem', formItem)

// 当前组件的引用
const formItemRef = ref()

// 错误信息
const errorMessage = computed(() => {
    if (!formContext.value || !props.prop) return ''
    return formContext.value.errors[props.prop] || ''
})

// 是否必填
const isRequired = computed(() => {
    if (props.required) return true
    if (!formContext.value || !props.prop) return false

    const fieldRules = formContext.value.rules?.value?.[props.prop]
    if (!fieldRules) return false

    const rules = Array.isArray(fieldRules) ? fieldRules : [fieldRules]
    return rules.some((rule) => rule.required)
})

// 标签样式
const labelStyle = computed(() => {
    if (!formContext.value) return {}

    const style: Record<string, any> = {}

    if (formContext.value.labelWidth?.value !== 'auto') {
        style.width = addUnit(formContext.value.labelWidth?.value)
    }

    if (formContext.value.labelAlign?.value) {
        style.textAlign = formContext.value.labelAlign.value
    }

    return style
})

// 标签位置
const labelPos = computed(() => {
    return formContext.value?.labelPosition?.value || 'left'
})

// 监听表单数据变化
// watch(
//   () => formContext?.formData[props.prop],
//   (newVal) => {
//     if (props.prop && formContext) {
//       formContext.setFieldValue(props.prop, newVal)
//       validate('change')
//     }
//   },
//   { immediate: true },
// )

// 验证字段
const validate = (trigger?: FormValidateTrigger) => {
    if (!formContext.value || !props.prop) return true

    const value = formContext.value.getFieldValue(props.prop)
    return formContext.value.validateField(props.prop, value, trigger)
}

// 重置字段
const resetField = () => {
    if (!formContext.value || !props.prop) return

    formContext.value.setFieldValue(props.prop, undefined)
    formContext.value.validateField(props.prop, undefined)
}

// 清除验证
const clearValidate = () => {
    if (!formContext.value || !props.prop) return

    delete formContext.value.errors[props.prop]
}


// 暴露方法给父组件
defineExpose<IFormItemExpose>({
    validate,
    resetField,
    clearValidate
})
</script>

<style lang="scss">
@use './index.scss';
</style>
