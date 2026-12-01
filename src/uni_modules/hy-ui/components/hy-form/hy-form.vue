<template>
    <view class="hy-form" :class="customClass" :style="customStyle">
        <slot></slot>
    </view>
</template>

<script lang="ts">
export default {
    name: 'hy-form',
    options: {
        addGlobalClass: true,
        virtualHost: true,
        styleIsolation: 'shared'
    }
}
</script>

<script setup lang="ts">
import { reactive, toRefs } from 'vue'
import type { ComponentPublicInstance, InjectionKey } from 'vue'
import { clearVal, error, isArray, useChildren } from '../../libs'
import formProps from './props'
import type { IFormEmits, IFormExpose } from './typing'
import type { IFormContext } from '../hy-form-item/typing'

/**
 * 表单组件父组件，需要搭配hy-form-item
 * @displayName hy-form
 */
defineOptions({})

const props = defineProps(formProps)
const emit = defineEmits<IFormEmits>()

// 表单数据
const formData = reactive(props.model || {})
const errors = reactive<Record<string, string>>({})

// 表单上下文（form-item 的注册/注销由 useChildren 自动维护）
const formContext = {
    ...toRefs(props),
    formData,
    errors,
    validateField: (field: string, value: any, trigger?: 'blur' | 'change') => {
        const fieldRules = props.rules?.[field]
        if (!fieldRules) return true

        const rules = isArray(fieldRules) ? fieldRules : [fieldRules]
        let isValid = true
        let errorMessage = ''

        for (const rule of rules) {
            // 检查触发时机
            if (
                (trigger && !rule.trigger) ||
                (trigger && rule.trigger && !rule.trigger.includes(trigger))
            ) {
                continue
            }

            // 必填校验
            if (rule.required && (!value || value === '')) {
                errorMessage = rule.message || `${field} 是必填项`
                isValid = false
                break
            }

            // 长度校验
            if (rule.min && String(value).length < rule.min) {
                errorMessage = rule.message || `${field} 长度不能少于 ${rule.min} 个字符`
                isValid = false
                break
            }

            if (rule.max && String(value).length > rule.max) {
                errorMessage = rule.message || `${field} 长度不能超过 ${rule.max} 个字符`
                isValid = false
                break
            }

            // 类型校验
            if (rule.type === 'phone') {
                const phoneRegex = /^1[3-9]\d{9}$/
                if (!phoneRegex.test(String(value))) {
                    errorMessage = rule.message || '请输入正确的手机号'
                    isValid = false
                    break
                }
            }

            if (rule.type === 'email') {
                const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/
                if (!emailRegex.test(String(value))) {
                    errorMessage = rule.message || '请输入正确的邮箱格式'
                    isValid = false
                    break
                }
            }

            if (rule.type === 'password') {
                const passwordRegex =
                    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,}$/
                if (!passwordRegex.test(String(value))) {
                    errorMessage = rule.message || '密码至少8个字符，包含大小写字母、数字和特殊符号'
                    isValid = false
                    break
                }
            }

            // 自定义校验
            if (rule.validator) {
                const result = rule.validator(value)
                if (result === false || typeof result === 'string') {
                    errorMessage =
                        typeof result === 'string' ? result : rule.message || `${field} 校验失败`
                    isValid = false
                    break
                }
            }
        }

        if (isValid) {
            delete errors[field]
        } else {
            errors[field] = errorMessage
        }

        return isValid
    },
    setFieldValue: (field: string, value: any) => {
        formData[field] = value
    },
    getFieldValue: (field: string) => {
        return formData[field]
    }
}

/** hy-form 与 hy-form-item 之间的注入标识，Symbol.for 保证两个组件取到同一 symbol */
const FORM_KEY: InjectionKey<IFormContext> = Symbol.for('hy-form')

// 提供表单上下文给子组件，children 即所有已注册的 form-item 实例（$props 含 prop 字段标识）
const { children: formItems, linkChildren } = useChildren<
    ComponentPublicInstance<{ prop?: string }>,
    IFormContext
>(FORM_KEY)
linkChildren(formContext)

// 验证所有字段
const validate = (): Promise<boolean> => {
    return new Promise((resolve, reject) => {
        let isValid = true
        const allErrors: Record<string, string> = {}

        formItems.forEach((item) => {
            // 子组件公开实例上需用 $props 读取业务属性，proxy 上无裸 props 属性
            const field = item.$props?.prop
            if (field) {
                const value = formData[field]
                const fieldValid = formContext.validateField(field, value)
                if (!fieldValid) {
                    isValid = false
                    allErrors[field] = errors[field]
                }
            }
        })

        emit('validate', isValid, allErrors)
        if (isValid) {
            resolve(isValid)
        } else {
            reject(isValid)
            error(JSON.stringify(allErrors))
        }
    })
}

// 重置表单
const resetFields = () => {
    clearVal(formData)
    Object.keys(errors).forEach((key) => {
        delete errors[key]
    })
}

// 清除验证
const clearValidate = (fields?: string[]) => {
    if (fields) {
        fields.forEach((field) => {
            delete errors[field]
        })
    } else {
        Object.keys(errors).forEach((key) => {
            delete errors[key]
        })
    }
}

// 提交表单
const submit = async () => {
    if (await validate()) {
        emit('submit', { ...formData })
        return formData
    }
    return false
}

defineExpose<IFormExpose>({
    validate,
    resetFields,
    clearValidate,
    submit,
    formData,
    errors
})
</script>

<style lang="scss" scoped>
.hy-form {
    width: 100%;
}
</style>
