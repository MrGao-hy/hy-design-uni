<template>
    <view :class="rootClass" :style="[groupStyle, customStyle]">
        <slot />
    </view>
</template>

<script lang="ts">
export default {
    name: 'hy-step-group',
    options: {
        addGlobalClass: true,
        virtualHost: true,
        styleIsolation: 'shared'
    }
}
</script>

<script lang="ts" setup>
import { computed } from 'vue'
import type { CSSProperties, InjectionKey } from 'vue'
import { addUnit, useChildren } from '../../libs'
import type { IStepGroupContext } from './typing'
import stepGroupProps from './props'

const props = defineProps(stepGroupProps)

/** hy-step-group 与 hy-step-item 之间的注入标识，Symbol.for 保证两个组件取到同一 symbol */
const STEP_GROUP_KEY: InjectionKey<IStepGroupContext> = Symbol.for('hy-step-group')

const { linkChildren } = useChildren(STEP_GROUP_KEY)

// 向子组件注入当前组件的 props 代理，子组件读取时保持响应性
linkChildren({ props })

/** 根节点类名 */
const rootClass = computed<string>(() => {
    return `hy-step-group ${props.customClass} ${props.direction === 'column' ? 'is-vertical' : ''}`
})

/**
 * 把颜色/尺寸 props 映射为 hy-step-item 的组件级 CSS 变量
 * @param options 激活色、未激活色与指示器大小
 */
const createStepItemCssVars = (options: {
    activeColor?: string
    inactiveColor?: string
    iconSize?: string | number
}): CSSProperties => {
    const style: CSSProperties = {}
    const { activeColor, inactiveColor, iconSize } = options
    if (activeColor) {
        style['--hy-step-item-circle-process-bg'] = activeColor
        style['--hy-step-item-circle-text-finished-color'] = activeColor // 已完成状态的实心圆图标颜色
        style['--hy-step-item-dot-process-bg'] = activeColor
        style['--hy-step-item-dot-finished-bg'] = activeColor
        style['--hy-step-item-line-active-color'] = activeColor
        style['--hy-step-item-title-active-color'] = activeColor
    }
    if (inactiveColor) {
        style['--hy-step-item-circle-text-color'] = inactiveColor
        style['--hy-step-item-line-color'] = inactiveColor
    }
    if (iconSize !== '' && iconSize !== undefined) {
        const size = addUnit(iconSize)
        style['--hy-step-item-indicator-size'] = size
        style['--hy-step-item-icon-size'] = size
    }
    return style
}

/** 容器样式：把颜色/尺寸 props 映射为 hy-step-item 的组件级 CSS 变量，子步骤项统一继承 */
const groupStyle = computed<CSSProperties>(() => {
    return createStepItemCssVars({
        activeColor: props.activeColor,
        inactiveColor: props.inactiveColor,
        iconSize: props.iconSize
    })
})
</script>

<style lang="scss">
@use './index.scss';
</style>
