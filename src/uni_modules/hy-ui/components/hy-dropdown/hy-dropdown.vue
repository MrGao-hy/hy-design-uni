<template>
    <view class="hy-dropdown" :class="customClass" :style="dropdownStyle">
        <slot></slot>
    </view>
</template>

<script lang="ts">
export default {
    name: 'hy-dropdown',
    options: {
        addGlobalClass: true,
        virtualHost: true,
        styleIsolation: 'shared'
    }
}
</script>

<script setup lang="ts">
import { ref, computed } from 'vue'
import type { CSSProperties, InjectionKey } from 'vue'
import { addUnit, useChildren } from '../../libs'
import dropdownProps from './props'
import type { IDropdownContext } from './typing'

/**
 * 主要提供筛选下拉筛选框，内置基础筛选功能，可以根据自己的需求自定义筛选项。
 * @displayName hy-dropdown
 */
defineOptions({})

const props = defineProps(dropdownProps)

//样式设置
const dropdownStyle = computed(() => {
    const style: CSSProperties = props.sticky
        ? {
              position: 'fixed',
              left: 0,
              // #ifdef H5
              top: '44px'
              // #endif
          }
        : {}
    // #ifndef H5
    if (props.sticky) style.top = '0px'
    // #endif
    style.height = addUnit(props.height)
    style.zIndex = props.zIndex
    if (props.borderBottom) style.borderBottom = '1px solid #dadbde'

    return Object.assign(style, props.customStyle)
})

//当前打开的项（以标题标识）
const currentDropItem = ref('')

/** hy-dropdown 与 hy-dropdown-item 之间的注入标识，Symbol.for 保证两个组件取到同一 symbol */
const DROPDOWN_KEY: InjectionKey<IDropdownContext> = Symbol.for('hy-dropdown')

// 向子组件注入 props 代理与当前展开项，子组件读取时保持响应性；注册/注销由 useChildren 自动维护
const { linkChildren } = useChildren(DROPDOWN_KEY)
linkChildren({ props, currentDropItem })
</script>

<style lang="scss">
@use './index.scss';
</style>
