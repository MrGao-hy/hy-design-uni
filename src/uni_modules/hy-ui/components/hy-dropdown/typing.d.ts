import type { ExtractPropTypes, Ref } from 'vue'
import type dropdownProps from './props'

export interface HyDropdownProps extends ExtractPropTypes<typeof dropdownProps> {}

/**
 * hy-dropdown 向 hy-dropdown-item 注入的上下文
 * props 为父组件 defineProps 返回的响应式代理，子组件读取时可保持响应性
 */
export interface IDropdownContext {
    props: HyDropdownProps
    /** 当前展开项的标题 */
    currentDropItem: Ref<string>
}
