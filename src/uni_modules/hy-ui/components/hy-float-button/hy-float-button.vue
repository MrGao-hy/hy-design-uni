<template>
    <view
        :class="['hy-float-button', customClass]"
        :style="rootStyle"
        @touchstart="handleTouchStart"
        @touchmove.stop.prevent="handleTouchMove"
        @touchend="handleTouchEnd"
        @click.stop
    >
        <view
            id="trigger"
            class="hy-float-button__trigger-box"
            :style="{ visibility: inited ? 'visible' : 'hidden' }"
            @click.stop
        >
            <slot v-if="$slots.trigger" name="trigger"></slot>
            <hy-button
                v-else
                custom-class="hy-float-button__trigger"
                shape="circle"
                :type="type"
                :disabled="disabled"
                @click="handleClick"
            >
                <hy-icon
                    custom-class="hy-float-button__icon"
                    :size="isActive ? 23 : 35"
                    :name="isActive ? activeIcon : inactiveIcon"
                />
            </hy-button>
        </view>

        <!-- 动作按钮容器：收起时整体缩放汇聚到主按钮中心被完全遮住，展开时从按钮中心绽放 -->
        <view
            v-if="expandable"
            :class="[
                'hy-float-button__actions',
                `hy-float-button__actions--${fabPlacement}`,
                { 'hy-float-button__actions--active': isActive }
            ]"
        >
            <!-- list 非空优先渲染（不依赖 $slots 检测：条件插槽模板也会让 default slot 恒存在，
                 小程序端插槽不支持 fallback 内容）；需要完全自定义时将 list 留空用插槽 -->
            <template v-if="list.length">
                <hy-button
                    v-for="(item, index) in list"
                    :key="index"
                    :custom-class="
                        item.label
                            ? 'hy-float-button__item hy-float-button__item--label'
                            : 'hy-float-button__item'
                    "
                    shape="circle"
                    :type="item.type"
                    :color="item.bgColor"
                    @click="handleSelect(item, index)"
                >
                    <hy-icon
                        v-if="item.icon"
                        :name="item.icon.name"
                        :size="item.icon?.size || '18'"
                        :color="item?.color || item.icon?.color"
                        :stop="item.icon?.stop"
                        :bold="item.icon?.bold"
                        :custom-prefix="item.icon?.customPrefix"
                        :custom-style="item.icon?.customStyle"
                        :custom-class="item.icon?.customClass"
                    ></hy-icon>
                    <text
                        v-if="item.label"
                        :style="{ color: item.color }"
                        class="hy-float-button__item-text"
                        >{{ item.label }}</text
                    >
                </hy-button>
            </template>
            <slot v-else></slot>
        </view>
    </view>
</template>

<script lang="ts">
export default {
    name: 'hy-float-button',
    options: {
        addGlobalClass: true,
        virtualHost: true,
        styleIsolation: 'shared'
    }
}
</script>

<script lang="ts" setup>
import {
    computed,
    getCurrentInstance,
    inject,
    onBeforeUnmount,
    onMounted,
    reactive,
    ref,
    watch
} from 'vue'
import type { CSSProperties } from 'vue'
import type {
    IFloatButtonEmits,
    IFloatButtonExpose,
    IFloatButtonItem,
    FabPlacementType
} from './typing'
import floatButtonProps from './props'
import {
    type Queue,
    queueKey,
    getRect,
    getWindowInfo,
    isH5,
    closeOther,
    pushToQueue,
    removeFromQueue
} from '../../libs'
// 组件
import HyButton from '../hy-button/hy-button.vue'
import HyIcon from '../hy-icon/hy-icon.vue'

/**
 * 悬浮动作按钮组件，按下可显示一组动作按钮。
 * @displayName hy-float-button
 */
defineOptions({})

const props = defineProps(floatButtonProps)
const emit = defineEmits<IFloatButtonEmits>()

const inited = ref<boolean>(false) // 是否初始化完成
const isActive = ref<boolean>(false) // 是否激活状态
const queue = inject<Queue | null>(queueKey, null)
const { proxy } = getCurrentInstance() as any

watch(
    () => props.active,
    (newValue) => {
        isActive.value = newValue
    },
    { immediate: true }
)

// 展开时互斥关闭队列中的其他组件（dropdown、popover 等）
watch(
    () => isActive.value,
    (newValue) => {
        if (newValue) {
            if (queue && queue.closeOther) {
                queue.closeOther(proxy)
            } else {
                closeOther(proxy)
            }
        }
    }
)

watch(
    () => props.position,
    () => initPosition()
)

const top = ref<number>(0)
const left = ref<number>(0)
const screen = reactive({ width: 0, height: 0 })
const fabSize = reactive({ width: 56, height: 56 })
const bounding = reactive({
    minTop: 0,
    minLeft: 0,
    maxTop: 0,
    maxLeft: 0
})

/**
 * 计算拖动边界与屏幕尺寸
 * */
async function getBounding() {
    const sysInfo = getWindowInfo()
    try {
        const triggerInfo = await getRect('#trigger', false, proxy)
        fabSize.width = (triggerInfo.width as number) || 56
        fabSize.height = (triggerInfo.height as number) || 56
    } catch (error) {
        console.log(error)
    }

    const { top = 16, left = 16, right = 16, bottom = 16 } = props.gap
    screen.width = sysInfo.windowWidth
    screen.height = isH5 ? sysInfo.windowTop + sysInfo.windowHeight : sysInfo.windowHeight
    bounding.minTop = isH5 ? sysInfo.windowTop + top : top
    bounding.minLeft = left
    bounding.maxLeft = screen.width - fabSize.width - right
    bounding.maxTop = screen.height - fabSize.height - bottom
}

/**
 * 根据 position 初始化悬浮按钮坐标
 * */
function initPosition() {
    const pos = props.position
    const { minLeft, minTop, maxLeft, maxTop } = bounding
    const centerY = (maxTop + minTop) / 2
    const centerX = (maxLeft + minLeft) / 2

    switch (pos) {
        case 'left-top':
            top.value = minTop
            left.value = minLeft
            break
        case 'right-top':
            top.value = minTop
            left.value = maxLeft
            break
        case 'left-bottom':
            top.value = maxTop
            left.value = minLeft
            break
        case 'right-bottom':
            top.value = maxTop
            left.value = maxLeft
            break
        case 'left-center':
            top.value = centerY
            left.value = minLeft
            break
        case 'right-center':
            top.value = centerY
            left.value = maxLeft
            break
        case 'top-center':
            top.value = minTop
            left.value = centerX
            break
        case 'bottom-center':
            top.value = maxTop
            left.value = centerX
            break
    }
}

// 按下时坐标相对于元素的偏移量
const touchOffset = reactive({ x: 0, y: 0 })
const attractTransition = ref<boolean>(false)

function handleTouchStart(e: TouchEvent) {
    if (!props.draggable) return
    const touch = e.touches[0]
    touchOffset.x = touch.clientX - left.value
    touchOffset.y = touch.clientY - top.value
    attractTransition.value = false
}

function handleTouchMove(e: TouchEvent) {
    if (!props.draggable) return
    const touch = e.touches[0]
    const { minLeft, minTop, maxLeft, maxTop } = bounding
    let x = touch.clientX - touchOffset.x
    let y = touch.clientY - touchOffset.y

    if (x < minLeft) x = minLeft
    else if (x > maxLeft) x = maxLeft

    if (y < minTop) y = minTop
    else if (y > maxTop) y = maxTop

    top.value = y
    left.value = x
}

function handleTouchEnd() {
    if (!props.draggable) return

    // 松手后自动吸边，弹出朝向由 fabPlacement 根据吸边后位置自动推导
    const screenCenterX = screen.width / 2
    const fabCenterX = left.value + fabSize.width / 2
    attractTransition.value = true

    if (fabCenterX < screenCenterX) {
        left.value = bounding.minLeft
    } else {
        left.value = bounding.maxLeft
    }
}

const rootStyle = computed(() => {
    const style: CSSProperties = {
        top: `${top.value}px`,
        left: `${left.value}px`,
        transition: attractTransition.value ? 'all ease 0.3s' : 'none'
    }
    style['z-index'] = props.zIndex
    return Object.assign(style, props.customStyle)
})

/**
 * 菜单实际弹出朝向：由展开轴 direction 与按钮当前位置实时推导，
 * 始终朝屏幕中心方向（row 靠左向右弹/靠右向左弹；column 靠上向下弹/靠下向上弹），
 * position 切换与拖拽吸边后自动跟随
 * */
const fabPlacement = computed<FabPlacementType>(() => {
    const fabCenterX = left.value + fabSize.width / 2
    const fabCenterY = top.value + fabSize.height / 2
    if (props.direction === 'row') {
        return fabCenterX < screen.width / 2 ? 'right' : 'left'
    }
    return fabCenterY < screen.height / 2 ? 'bottom' : 'top'
})

/**
 * 点击触发器
 * */
function handleClick() {
    if (props.disabled) return
    if (!props.expandable) {
        emit('click')
        return
    }
    isActive.value = !isActive.value
    emit('update:active', isActive.value)
}

function open() {
    isActive.value = true
    emit('update:active', true)
}

function close() {
    isActive.value = false
    emit('update:active', false)
}

/**
 * 点击 list 模式的动作项：通知选中项并收起菜单
 * */
function handleSelect(item: IFloatButtonItem, index: number) {
    emit('select', item, index)
    close()
}

onMounted(() => {
    if (queue && queue.pushToQueue) {
        queue.pushToQueue(proxy)
    } else {
        pushToQueue(proxy)
    }

    getBounding().then(() => {
        initPosition()
        inited.value = true
    })
})

onBeforeUnmount(() => {
    if (queue && queue.removeFromQueue) {
        queue.removeFromQueue(proxy)
    } else {
        removeFromQueue(proxy)
    }
})

defineExpose<IFloatButtonExpose>({
    open,
    close
})
</script>

<style lang="scss">
@use './index.scss';
</style>
