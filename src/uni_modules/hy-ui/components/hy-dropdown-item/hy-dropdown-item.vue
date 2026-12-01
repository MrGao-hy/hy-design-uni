<template>
    <!-- 标题栏 -->
    <view
        :class="[
            'hy-dropdown-item__header',
            isOpen && 'is-active',
            disabled && 'is-disabled',
            customClass
        ]"
        :style="customStyle"
        @click="handleClick"
    >
        <text
            class="hy-dropdown-item__header--title"
            :style="{ color: currentColor, fontSize: addUnit(titleSize) }"
        >
            {{ title }}
        </text>
        <hy-icon
            :custom-style="{
                transform: isOpen ? 'rotate(-180deg)' : 'rotate(0deg)'
            }"
            :name="menuIcon"
            :size="menuIconSize"
            :color="currentColor"
        ></hy-icon>
    </view>
    <!-- 下拉弹窗 -->
    <hy-overlay :show="isOpen" :custom-style="{ top: addUnit(dropPopupTop) }" @click="closePopupFn">
        <view
            class="hy-dropdown-item__main"
            :style="{ top: addUnit(dropPopupTop), height: addUnit(dropHeight) }"
        >
            <view class="hy-dropdown-item__main--container" :class="customClass">
                <!-- 插槽 -->
                <slot v-if="hasSlot"></slot>
                <!-- 选项 -->
                <view class="hy-dropdown-item__main--container__list" v-else>
                    <view
                        :class="[
                            'hy-dropdown-item__main--container__list-item',
                            currentIndex === index && 'is-active'
                        ]"
                        v-for="(item, index) in menus"
                        :key="item.value || index"
                        @click="onSelect(item, index)"
                    >
                        <view
                            class="hy-dropdown-item__main--container__list-item--label"
                            :style="{
                                color: currentIndex === index ? currentColor : inactiveColor
                            }"
                        >
                            {{ item.label }}
                        </view>
                        <!-- 勾选图标 -->
                        <hy-icon
                            v-if="currentIndex === index"
                            :color="currentColor"
                            :name="IconConfig.CHECK"
                        ></hy-icon>
                    </view>
                </view>
            </view>
        </view>
    </hy-overlay>
</template>

<script lang="ts">
export default {
    name: 'hy-dropdown-item',
    options: {
        styleIsolation: 'shared'
    }
}
</script>

<script setup lang="ts">
import { computed, ref, onMounted, watch, useSlots, getCurrentInstance } from 'vue'
import type { InjectionKey } from 'vue'
import type { IDropdownItemEmits, DropdownMenuItem } from './typing'
import type { IDropdownContext } from '../hy-dropdown/typing'
import { addUnit, getRect, throttle, IconConfig, useParent } from '../../libs'
import dropdownItemProps from './props'
// 组件
import HyOverlay from '../hy-overlay/hy-overlay.vue'
import HyIcon from '../hy-icon/hy-icon.vue'

/**
 * 主要提供筛选下拉筛选框，内置基础筛选功能，可以根据自己的需求自定义筛选项。和hy-dropdown组合用法
 * @displayName hy-dropdown-item
 */
defineOptions({})

const props = defineProps(dropdownItemProps)
const emit = defineEmits<IDropdownItemEmits>()

const slots = useSlots()
//是否有插槽
const hasSlot = computed(() => {
    return Object.keys(slots).length > 0
})
const instance = getCurrentInstance()

/** 与 hy-dropdown.vue 内通过 Symbol.for 取同一 symbol，保证 provide/inject 匹配 */
const DROPDOWN_KEY: InjectionKey<IDropdownContext> = Symbol.for('hy-dropdown')

// 注入父组件上下文（setup 期同步获取，未包裹 hy-dropdown 时为 null），并向父组件注册自身
const { parent: dropdownCtx } = useParent<IDropdownContext>(DROPDOWN_KEY)
//父的props值
const dropdownProps = dropdownCtx.value?.props
const { titleSize, menuIcon, menuIconSize, inactiveColor } = dropdownProps ?? {}
//当前打开的dropItem项（标签名）
const currentDropItem = dropdownCtx.value?.currentDropItem
//当前文字/箭头颜色：禁用态优先展示禁用色（跟随全局禁用token，可通过组件级变量覆盖）
const currentColor = computed(() => {
    if (props.disabled) {
        return 'var(--hy-dropdown-item-disabled-color, var(--hy-text-color--disabled, #FFFFFF3F))'
    }
    return isOpen.value ? dropdownProps?.activeColor : inactiveColor
})
//是否打开
const isOpen = ref<boolean>(false)
//下拉弹窗距离页面顶部距离
const dropPopupTop = ref(0)
//下拉弹窗高度
const dropHeight = ref<string | number>(0)
//下拉选项当前选中的索引
const currentIndex = ref(-1)

//动态class
const customClass = computed(() => (isOpen.value ? 'visible' : 'hidden'))

onMounted(() => {
    getDropPopupTop()
})

/**
 * @description 计算下拉弹窗区域距离页面顶部距离
 * */
const getDropPopupTop = () => {
    getRect('.hy-dropdown-item__header', false, instance).then((rect) => {
        const { bottom } = rect as UniApp.NodeInfo
        // #ifdef H5
        //H5需要加上导航栏高度，固定44px
        dropPopupTop.value = (bottom || 0) + 44
        // #endif
        //  #ifndef H5
        dropPopupTop.value = bottom || 0
        // #endif
    })
}

watch(isOpen, (v) => {
    //打开状态显示父容器
    if (v) {
        dropHeight.value = 'auto'
    } else {
        //关闭状态隐藏父容器
        //延迟改变使得关闭动画能完整呈现
        setTimeout(() => {
            dropHeight.value = 0
        }, 200)
    }
})
/**
 * @description 动态控制开关,
 * @desc 防止点击展开后在点击下一个，导致上一个没有关闭bug
 * */
watch(
    () => currentDropItem?.value,
    (newVal) => {
        //关闭其他条件的下拉弹窗
        if (newVal !== props.title) {
            isOpen.value = false
        }
    }
)

//根据双向绑定值动态设置下拉选中项索引
watch(
    () => props.modelValue,
    (newVal) => {
        currentIndex.value = props.menus.findIndex((item) => item.value === newVal)
    },
    { immediate: true }
)

//选中监听
const onSelect = (item: DropdownMenuItem, index: number) => {
    isOpen.value = false
    if (index !== currentIndex.value) {
        currentIndex.value = index
        emit('update:modelValue', item.value)
        emit('change', item, index)
    }
}

/**
 * @description 打开或关闭
 * */
const handleClick = () => {
    //禁用态直接拦截，不展开下拉弹窗
    if (props.disabled) return
    throttle(() => {
        //节流处理，防止点击过快动画未结束又切换导致显示bug
        isOpen.value = !isOpen.value
        if (isOpen.value) {
            // 防止点击展开后在点击下一个，导致上一个没有关闭bug
            if (dropdownCtx.value) dropdownCtx.value.currentDropItem.value = props.title ?? ''
            getDropPopupTop()
        }
    })
}

/**
 * @description 点击遮罩框关闭弹窗
 * */
const closePopupFn = () => {
    if (dropdownProps?.closeOnClickMask) {
        isOpen.value = false
    }
}
</script>

<style lang="scss">
@use './index.scss';
</style>
