import type { ThemeType } from '../../libs'
import type { HyIconProps } from '../hy-icon/typing'

/**
 * 悬浮按钮位置类型
 *
 * 用于控制悬浮按钮在可视区域中的初始显示位置。
 * left-top-左上角
 * left-bottom-左下角
 * right-top-右上角
 * right-bottom-右下角
 * left-center-左侧居中
 * right-center-右侧居中
 * top-center-顶部居中
 * bottom-center-底部居中
 */
export type FloatPositionType =
    | 'left-top'
    | 'left-bottom'
    | 'right-top'
    | 'right-bottom'
    | 'left-center'
    | 'right-center'
    | 'top-center'
    | 'bottom-center'

/**
 * 悬浮按钮菜单展开轴方向
 *
 * row-水平弹出：靠左时向右弹、靠右时向左弹（自动朝屏幕中心方向）
 * column-垂直弹出：靠上时向下弹、靠下时向上弹（自动朝屏幕中心方向）
 */
export type FabDirectionType = 'row' | 'column'

/**
 * 菜单实际弹出朝向（内部根据悬浮按钮位置自动推导，不对外暴露）
 *
 * top-向上弹出
 * right-向右弹出
 * bottom-向下弹出
 * left-向左弹出
 */
export type FabPlacementType = 'top' | 'right' | 'bottom' | 'left'

/**
 * 悬浮按钮与可视区域边缘的间距
 */
export interface IGap {
    left?: number
    right?: number
    top?: number
    bottom?: number
}

/**
 * list 模式动作项配置
 */
export interface IFloatButtonItem {
    /** 动作项图标配置，透传 hy-icon 各属性；不传时仅显示 label 文字 */
    icon?: Partial<HyIconProps>
    /**
     * 动作项按钮类型
     * @values primary,success,warning,error,info
     */
    type?: ThemeType
    bgColor?: string;
    color?: string;
    /** 动作项文字，显示在图标右侧，点击时随 select 事件回传 */
    label?: string
}

export interface IFloatButtonEmits {
    /** 展开状态变化时触发，配合 v-model:active 使用 */
    'update:active': [value: boolean]
    /** expandable 设置为 false 时，点击触发器触发 */
    click: []
    /** 点击 list 模式的动作项时触发 */
    select: [item: IFloatButtonItem, index: number]
}

export interface IFloatButtonExpose {
    /** 展开动作按钮菜单 */
    open: () => void
    /** 收起动作按钮菜单 */
    close: () => void
}
