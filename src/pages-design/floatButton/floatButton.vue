<template>
    <!-- 在根元素监听冒泡点击，点击页面其他地方时自动收起 fab -->
    <view @click="closeOutside">
        <hy-float-button
            v-model:active="active"
            :type="type"
            :position="position"
            :direction="direction"
            :draggable="draggable"
            :expandable="expandable"
            :disabled="disabled"
            :list="useList ? actions2 : []"
            @select="onAction"
            @click="onTriggerClick"
        >
                        <template v-if="!useList">
                            <hy-button
                                v-for="(item, index) in actions"
                                :key="index"
                                custom-class="hy-float-button-demo__action"
                                shape="circle"
                                :type="item.type"
                                @click="onAction(item)"
                            >
                                <hy-icon :name="item.icon?.name" size="18px"></hy-icon>
                            </hy-button>
                        </template>
        </hy-float-button>

        <!-- 设置面板阻断冒泡：调节开关时不触发 closeOutside 误收起 fab -->
        <view class="hy-setting__box" @click.stop>
            <view class="hy-title">{{ t('typeSection') }}</view>
            <hy-subsection :list="list_1" v-model="type"></hy-subsection>

            <view class="hy-title">{{ t('directionSection') }}</view>
            <hy-subsection :list="list_2" v-model="direction"></hy-subsection>

            <view class="hy-title">{{ t('positionSection') }}</view>
            <hy-subsection :list="list_3" v-model="position"></hy-subsection>

            <view class="hy-title">{{ t('activeSwitch') }}</view>
            <hy-switch v-model="active"></hy-switch>

            <view class="hy-title">{{ t('draggableSwitch') }}</view>
            <hy-switch v-model="draggable"></hy-switch>

            <view class="hy-title">{{ t('expandSwitch') }}</view>
            <hy-switch v-model="expandable"></hy-switch>

            <view class="hy-title">{{ t('listSwitch') }}</view>
            <hy-switch v-model="useList"></hy-switch>

            <view class="hy-title">{{ t('disabledSwitch') }}</view>
            <hy-switch v-model="disabled"></hy-switch>
        </view>
    </view>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useQueue, IconConfig } from '@/uni_modules/hy-ui'
import { usePageTitle, useShareButton, useTranslate } from '@/composables'
import type { FabDirectionType, FloatPositionType, IFloatButtonItem, ThemeType } from '@/uni_modules/hy-ui'

definePage({
    style: {
        navigationBarTitleText: '悬浮按钮'
    }
})

const { t } = useTranslate('floatButton')
usePageTitle('floatButton')

// 点击页面其他地方时收起 fab
const { closeOutside } = useQueue()

// 展开状态（v-model:active）
const active = ref(false)
const type = ref<ThemeType>('primary')
const direction = ref<FabDirectionType>('column')
const position = ref<FloatPositionType>('right-bottom')
const draggable = ref(false)
const expandable = ref(true)
const disabled = ref(false)
// 是否使用 list 模式直接渲染动作项；false 时通过默认插槽自定义
const useList = ref(true)

// 动作按钮集合（icon 透传 hy-icon 属性，label 显示在图标右侧）
const actions = computed<IFloatButtonItem[]>(() => [
    { icon: { name: IconConfig.LIKE_FILL }, type: 'error', label: t('actionLike') },
    { icon: { name: IconConfig.BOOKMARK_FILL }, type: 'warning', label: t('actionStar') },
    { icon: { name: IconConfig.COUPON_FILL }, type: 'success', label: t('actionCoin') },
    { icon: { name: IconConfig.MESSAGE_FILL }, type: 'primary', label: t('actionShare') }
])

// 动作按钮集合（纯文字动作项验证胶囊形样式）
const actions2 = computed<IFloatButtonItem[]>(() => [
    { type: 'error', label: t('actionLike') },
    { type: 'warning', label: t('actionStar') },
    { icon: { name: IconConfig.COUPON_FILL }, type: 'success', color:'red', label: t('actionCoin') },
    { icon: { name: IconConfig.MESSAGE_FILL }, bgColor: 'pink', label: t('actionShare') }
])

const list_1 = computed(() => [
    { name: t('typePrimary'), value: 'primary' },
    { name: t('typeSuccess'), value: 'success' },
    { name: t('typeWarning'), value: 'warning' },
    { name: t('typeError'), value: 'error' },
    { name: t('typeInfo'), value: 'info' }
])

const list_2 = computed(() => [
    { name: t('directionRow'), value: 'row' },
    { name: t('directionColumn'), value: 'column' }
])

const list_3 = computed(() => [
    { name: t('posLeftTop'), value: 'left-top' },
    { name: t('posRightTop'), value: 'right-top' },
    { name: t('posLeftCenter'), value: 'left-center' },
    { name: t('posRightCenter'), value: 'right-center' },
    { name: t('posLeftBottom'), value: 'left-bottom' },
    { name: t('posRightBottom'), value: 'right-bottom' },
    { name: t('posTopCenter'), value: 'top-center' },
    { name: t('posBottomCenter'), value: 'bottom-center' }
])

// 点击单个动作按钮（插槽模式直接触发，list 模式由 select 事件回传）
const onAction = (item: IFloatButtonItem) => {
    uni.showToast({ title: item.label, icon: 'none' })
}

// expandable 为 false 时点击触发器
const onTriggerClick = () => {
    uni.showToast({ title: t('triggerClicked'), icon: 'none' })
}

useShareButton()
</script>

<style lang="scss">
/* 动作按钮紧凑圆形样式（作用于 fab 默认插槽内容） */
.hy-float-button-demo__action {
    min-width: auto !important;
    box-sizing: border-box;
    width: 45px !important;
    height: 45px !important;
    margin: 4px !important;
}
</style>
