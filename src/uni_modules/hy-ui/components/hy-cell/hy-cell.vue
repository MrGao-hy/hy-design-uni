<template>
    <view :class="['hy-cell', customClass]" :style="customStyle">
        <slot></slot>
    </view>
</template>

<script lang="ts">
export default {
    name: 'hy-cell',
    options: {
        virtualHost: true,
        styleIsolation: 'shared'
    }
}
</script>

<script setup lang="ts">
import { toRefs } from 'vue'
import type { InjectionKey } from 'vue'
import cellProps from './props'
import type { ICellEmits } from './typing'
import type { ICellContext } from '../hy-cell-item/typing'
import { useChildren } from '../../libs'

const props = defineProps(cellProps)
const emit = defineEmits<ICellEmits>()

const cellCtx = {
    ...toRefs(props),
    onClick: (name: string | number) => {
        emit('click', name)
    }
}

/** hy-cell 与 hy-cell-item 之间的注入标识，Symbol.for 保证两个组件取到同一 symbol */
const CELL_KEY: InjectionKey<ICellContext> = Symbol.for('hy-cell')

// 向子组件注入 props 代理与点击回调，子组件的注册/注销由 useChildren 自动维护
const { linkChildren } = useChildren(CELL_KEY)
linkChildren(cellCtx)
</script>

<style lang="scss" scoped></style>
