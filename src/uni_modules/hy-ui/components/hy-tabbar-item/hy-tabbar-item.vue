<template>
    <view :class="['hy-tabbar-item', customClass]" :style="customStyle" @click="handleClick">
        <view class="hy-tabbar-item__body">
            <hy-badge
                :value="value"
                :show="!!value"
                absolute
                :offset="tabbarConfig?.badgeProps?.value?.offset || [-10, 18]"
                :isDot="tabbarConfig?.badgeProps?.value?.isDot"
                :max="tabbarConfig?.badgeProps?.value?.max"
                :type="tabbarConfig?.badgeProps?.value?.type"
                :bgColor="tabbarConfig?.badgeProps?.value?.bgColor"
                :color="tabbarConfig?.badgeProps?.value?.color"
                :shape="tabbarConfig?.badgeProps?.value?.shape"
                :numberType="tabbarConfig?.badgeProps?.value?.numberType"
                :inverted="tabbarConfig?.badgeProps?.value?.inverted"
            >
            </hy-badge>
            <slot v-if="$slots.icon" name="icon" :active="active"></slot>
            <hy-icon
                v-else
                :name="icon"
                :custom-prefix="iconPrefix"
                :color="iconColor"
                :size="tabbarConfig?.iconSize?.value"
                :custom-class="`hy-tabbar-item__body-icon ${active ? 'is-active' : 'is-inactive'}`"
            ></hy-icon>
            <text
                v-if="title"
                :style="{ color: iconColor, fontSize: tabbarConfig?.fontSize?.value }"
                :class="`hy-tabbar-item__body-title ${active ? 'is-active' : 'is-inactive'}`"
            >
                {{ title }}
            </text>
        </view>
    </view>
</template>

<script lang="ts">
export default {
    name: 'hy-tabbar-item',
    options: {
        addGlobalClass: true,
        virtualHost: true,
        styleIsolation: 'shared'
    }
}
</script>

<script lang="ts" setup>
import { computed, ref } from 'vue'
import type { InjectionKey } from 'vue'
import { useParent } from '../../libs'
import tabbarItemProps from './props'
import type { ITabbarConfig } from './typing'

// 组件
import HyBadge from '../hy-badge/hy-badge.vue'
import HyIcon from '../hy-icon/hy-icon.vue'

/**
 * 底部导航栏，用于在不同页面之间进行切换。
 * @displayName hy-tabbar-item
 */
defineOptions({})

const props = defineProps(tabbarItemProps)

/** 与 hy-tabbar-group.vue 内通过 Symbol.for 取同一 symbol，保证 provide/inject 匹配 */
const TABBAR_KEY: InjectionKey<ITabbarConfig> = Symbol.for('hy-tabbar')

// 注入父组件配置（setup 期同步获取，未包裹 hy-tabbar-group 时为 null），并向父组件注册自身
const { parent: tabbarConfig } = useParent<ITabbarConfig>(TABBAR_KEY)
// 获取唯一 ID
const uid = ref<number>(tabbarConfig.value?.getIndex()!)

const iconColor = computed(() => {
    if (tabbarConfig.value) {
        if (active.value && tabbarConfig.value.activeColor?.value) {
            return tabbarConfig.value.activeColor.value
        }
        if (!active.value && tabbarConfig.value.inactiveColor?.value) {
            return tabbarConfig.value.inactiveColor.value
        }
    }
})

const active = computed(() => {
    const name = props.name || uid.value
    if (tabbarConfig.value) {
        return tabbarConfig.value.modelValue.value === name
    } else {
        return false
    }
})

/**
 * 点击tabbar选项
 */
function handleClick() {
    const index: string | number = props.name || uid.value
    if (tabbarConfig.value && index !== tabbarConfig.value.modelValue?.value) {
        tabbarConfig.value.setChange(index)
    }
}
</script>
<style lang="scss">
@use './index.scss';
</style>
