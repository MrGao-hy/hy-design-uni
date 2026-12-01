import type { CSSProperties, PropType } from 'vue'
import type { ThemeType } from '../../libs'
import { IconConfig } from '../../libs'
import type { FabDirectionType, FloatPositionType, IFloatButtonItem, IGap } from './typing'

const floatButtonProps = {
    /** 是否激活（展开动作按钮菜单），支持 v-model:active */
    active: {
        type: Boolean,
        default: false
    },
    /** 动作项集合；传入后组件直接渲染动作按钮，无需通过默认插槽自定义，点击动作项触发 select 事件并收起菜单 */
    list: {
        type: Array as PropType<IFloatButtonItem[]>,
        default: () => []
    },
    /**
     * 触发器按钮的类型
     * @values primary,success,warning,error,info
     * */
    type: {
        type: String as PropType<ThemeType>,
        default: 'primary'
    },
    /**
     * 悬浮按钮位置
     * @values left-top,left-bottom,right-top,right-bottom,left-center,right-center,top-center,bottom-center
     * */
    position: {
        type: String as PropType<FloatPositionType>,
        default: 'right-bottom'
    },
    /** 按钮能否拖动；拖动松手后自动吸边，弹出朝向同样根据吸边后的位置自动推导 */
    draggable: {
        type: Boolean,
        default: false
    },
    /**
     * 动作按钮菜单展开轴方向；实际朝向根据悬浮按钮位置自动推导：
     * row-水平弹出（靠左向右弹、靠右向左弹）
     * column-垂直弹出（靠上向下弹、靠下向上弹）
     * @values row,column
     * */
    direction: {
        type: String as PropType<FabDirectionType>,
        default: 'column'
    },
    /** 是否禁用 */
    disabled: {
        type: Boolean,
        default: false
    },
    /** 悬浮按钮未展开时的图标 */
    inactiveIcon: {
        type: String,
        default: IconConfig.PLUS
    },
    /** 悬浮按钮展开时的图标 */
    activeIcon: {
        type: String,
        default: IconConfig.CLOSE
    },
    /** 自定义悬浮按钮层级 */
    zIndex: {
        type: Number,
        default: 99
    },
    /** 悬浮按钮与可视区域边缘的间距，单位px */
    gap: {
        type: Object as PropType<IGap>,
        default: { top: 16, left: 16, right: 16, bottom: 16 }
    },
    /** 点击触发器时是否展开/收起菜单；设置为 false 时点击仅触发 click 事件 */
    expandable: {
        type: Boolean,
        default: true
    },
    /** 定义需要用到的外部样式 */
    customStyle: {
        type: Object as PropType<CSSProperties>
    },
    /** 自定义外部类名 */
    customClass: String
}

export default floatButtonProps
