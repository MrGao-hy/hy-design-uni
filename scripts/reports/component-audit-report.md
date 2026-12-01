# @hy-app/ui 组件 API 生效性审计报告

> 生成时间: 2026/11/28 00:06:22  
> 审计范围: `src/package/components` 下 **92** 个组件  
> 检测方式: 静态分析（源码解析 + SCSS 真实编译验证），非运行时测试

## 一、摘要

| 检测维度 | 检查项 | 生效 | 疑似(warn) | 失效(fail) |
|---|---|---|---|---|
| Props（props.ts） | 1344 | 1297 | 42 | 5 |
| Slots（web-types） | 143 | 141 | 2 | 0 |
| Events（typing/defineEmits） | 231 | 231 | 0 | 0 |
| Methods（defineExpose） | 59 | 59 | 0 | 0 |
| CSS 变量（--hy-*） | 687 | 687 | 0 | 0 |

## 二、CSS 变量失效清单（修改后不生效）

未发现问题。

---

## 三、Props 失效清单

### hy-calendar

| Prop | 状态 | 原因 |
| `customList` | 失效 | props.ts 声明后在组件源码中无任何引用，修改该 prop 不会有任何效果 |

### hy-cell

| Prop | 状态 | 原因 |
| `border` | 疑似 | 组件通过 toRefs(props)/provide/useChildren 整体转发 props 给子组件，无法静态逐项确认消费点，请人工确认 |
| `disabled` | 疑似 | 组件通过 toRefs(props)/provide/useChildren 整体转发 props 给子组件，无法静态逐项确认消费点，请人工确认 |
| `clickable` | 疑似 | 组件通过 toRefs(props)/provide/useChildren 整体转发 props 给子组件，无法静态逐项确认消费点，请人工确认 |
| `size` | 疑似 | 组件通过 toRefs(props)/provide/useChildren 整体转发 props 给子组件，无法静态逐项确认消费点，请人工确认 |
| `arrange` | 疑似 | 组件通过 toRefs(props)/provide/useChildren 整体转发 props 给子组件，无法静态逐项确认消费点，请人工确认 |
| `isRightIcon` | 疑似 | 组件通过 toRefs(props)/provide/useChildren 整体转发 props 给子组件，无法静态逐项确认消费点，请人工确认 |
| `arrowDirection` | 疑似 | 组件通过 toRefs(props)/provide/useChildren 整体转发 props 给子组件，无法静态逐项确认消费点，请人工确认 |

### hy-checkbox-group

| Prop | 状态 | 原因 |
| `size` | 疑似 | 组件通过 toRefs(props)/provide/useChildren 整体转发 props 给子组件，无法静态逐项确认消费点，请人工确认 |
| `shape` | 疑似 | 组件通过 toRefs(props)/provide/useChildren 整体转发 props 给子组件，无法静态逐项确认消费点，请人工确认 |
| `disabled` | 疑似 | 组件通过 toRefs(props)/provide/useChildren 整体转发 props 给子组件，无法静态逐项确认消费点，请人工确认 |
| `activeColor` | 疑似 | 组件通过 toRefs(props)/provide/useChildren 整体转发 props 给子组件，无法静态逐项确认消费点，请人工确认 |
| `inactiveColor` | 疑似 | 组件通过 toRefs(props)/provide/useChildren 整体转发 props 给子组件，无法静态逐项确认消费点，请人工确认 |
| `iconSize` | 疑似 | 组件通过 toRefs(props)/provide/useChildren 整体转发 props 给子组件，无法静态逐项确认消费点，请人工确认 |
| `iconPlacement` | 疑似 | 组件通过 toRefs(props)/provide/useChildren 整体转发 props 给子组件，无法静态逐项确认消费点，请人工确认 |
| `borderBottom` | 疑似 | 组件通过 toRefs(props)/provide/useChildren 整体转发 props 给子组件，无法静态逐项确认消费点，请人工确认 |
| `labelSize` | 疑似 | 组件通过 toRefs(props)/provide/useChildren 整体转发 props 给子组件，无法静态逐项确认消费点，请人工确认 |
| `labelColor` | 疑似 | 组件通过 toRefs(props)/provide/useChildren 整体转发 props 给子组件，无法静态逐项确认消费点，请人工确认 |
| `labelDisabled` | 疑似 | 组件通过 toRefs(props)/provide/useChildren 整体转发 props 给子组件，无法静态逐项确认消费点，请人工确认 |

### hy-dropdown

| Prop | 状态 | 原因 |
| `activeColor` | 疑似 | 组件通过 toRefs(props)/provide/useChildren 整体转发 props 给子组件，无法静态逐项确认消费点，请人工确认 |
| `inactiveColor` | 疑似 | 组件通过 toRefs(props)/provide/useChildren 整体转发 props 给子组件，无法静态逐项确认消费点，请人工确认 |
| `titleSize` | 疑似 | 组件通过 toRefs(props)/provide/useChildren 整体转发 props 给子组件，无法静态逐项确认消费点，请人工确认 |
| `closeOnClickMask` | 疑似 | 组件通过 toRefs(props)/provide/useChildren 整体转发 props 给子组件，无法静态逐项确认消费点，请人工确认 |
| `menuIcon` | 疑似 | 组件通过 toRefs(props)/provide/useChildren 整体转发 props 给子组件，无法静态逐项确认消费点，请人工确认 |
| `menuIconSize` | 疑似 | 组件通过 toRefs(props)/provide/useChildren 整体转发 props 给子组件，无法静态逐项确认消费点，请人工确认 |

### hy-folding-panel

| Prop | 状态 | 原因 |
| `border` | 疑似 | 组件通过 toRefs(props)/provide/useChildren 整体转发 props 给子组件，无法静态逐项确认消费点，请人工确认 |
| `size` | 疑似 | 组件通过 toRefs(props)/provide/useChildren 整体转发 props 给子组件，无法静态逐项确认消费点，请人工确认 |

### hy-form

| Prop | 状态 | 原因 |
| `border` | 疑似 | 组件通过 toRefs(props)/provide/useChildren 整体转发 props 给子组件，无法静态逐项确认消费点，请人工确认 |
| `labelWidth` | 疑似 | 组件通过 toRefs(props)/provide/useChildren 整体转发 props 给子组件，无法静态逐项确认消费点，请人工确认 |
| `labelPosition` | 疑似 | 组件通过 toRefs(props)/provide/useChildren 整体转发 props 给子组件，无法静态逐项确认消费点，请人工确认 |
| `labelAlign` | 疑似 | 组件通过 toRefs(props)/provide/useChildren 整体转发 props 给子组件，无法静态逐项确认消费点，请人工确认 |

### hy-index-bar

| Prop | 状态 | 原因 |
| `sticky` | 疑似 | 组件通过 toRefs(props)/provide/useChildren 整体转发 props 给子组件，无法静态逐项确认消费点，请人工确认 |

### hy-picker

| Prop | 状态 | 原因 |
| `toolbarRightSlot` | 疑似 | 组件通过 toRefs(props)/provide/useChildren 整体转发 props 给子组件，无法静态逐项确认消费点，请人工确认 |

### hy-rich-text

| Prop | 状态 | 原因 |
| `domain` | 失效 | props.ts 声明后在组件源码中无任何引用，修改该 prop 不会有任何效果 |
| `scrollTable` | 失效 | props.ts 声明后在组件源码中无任何引用，修改该 prop 不会有任何效果 |
| `setTitle` | 失效 | props.ts 声明后在组件源码中无任何引用，修改该 prop 不会有任何效果 |
| `tagStyle` | 失效 | props.ts 声明后在组件源码中无任何引用，修改该 prop 不会有任何效果 |

### hy-step-group

| Prop | 状态 | 原因 |
| `current` | 疑似 | 组件通过 toRefs(props)/provide/useChildren 整体转发 props 给子组件，无法静态逐项确认消费点，请人工确认 |
| `space` | 疑似 | 组件通过 toRefs(props)/provide/useChildren 整体转发 props 给子组件，无法静态逐项确认消费点，请人工确认 |
| `alignCenter` | 疑似 | 组件通过 toRefs(props)/provide/useChildren 整体转发 props 给子组件，无法静态逐项确认消费点，请人工确认 |

### hy-tabbar-group

| Prop | 状态 | 原因 |
| `activeColor` | 疑似 | 组件通过 toRefs(props)/provide/useChildren 整体转发 props 给子组件，无法静态逐项确认消费点，请人工确认 |
| `inactiveColor` | 疑似 | 组件通过 toRefs(props)/provide/useChildren 整体转发 props 给子组件，无法静态逐项确认消费点，请人工确认 |
| `iconSize` | 疑似 | 组件通过 toRefs(props)/provide/useChildren 整体转发 props 给子组件，无法静态逐项确认消费点，请人工确认 |
| `fontSize` | 疑似 | 组件通过 toRefs(props)/provide/useChildren 整体转发 props 给子组件，无法静态逐项确认消费点，请人工确认 |
| `badgeProps` | 疑似 | 组件通过 toRefs(props)/provide/useChildren 整体转发 props 给子组件，无法静态逐项确认消费点，请人工确认 |

### hy-table

| Prop | 状态 | 原因 |
| `border` | 疑似 | 组件通过 toRefs(props)/provide/useChildren 整体转发 props 给子组件，无法静态逐项确认消费点，请人工确认 |
| `rowKey` | 疑似 | 组件通过 toRefs(props)/provide/useChildren 整体转发 props 给子组件，无法静态逐项确认消费点，请人工确认 |

---

## 四、Events 失效清单

未发现问题。

---

## 五、Slots 失效清单

### hy-empty

| 插槽 | 状态 | 原因 |
| `button` | 疑似 | 模板存在该插槽出口，但 web-types.json 未声明（文档缺失，不影响功能） |

### hy-form-group

| 插槽 | 状态 | 原因 |
| `item.field` | 疑似 | 仅有动态 :name 插槽出口，无法静态确认该具名插槽被渲染 |

---

## 六、Methods 失效清单

未发现问题。

## 七、SCSS 编译错误（已降级文本扫描，结果可能不完整）

无。


## 八、附录：全局 token 从未被组件库消费（疑似废弃）

- `--hy-text-color-2`
- `--hy-text-color-3`

## 九、方法学与局限

- **Props/Events/Methods** 为源码级词法匹配（已剥离注释），对动态拼接名称可能漏报，结论分 ok / 疑似 / 失效三级。
- **CSS 变量** 采用 SCSS 真实编译：变量须出现在编译产物某条规则的声明中，且该规则选择器类名能在组件模板/脚本文本中找到，方判定生效；含 `--` 的 modifier 类、`is-` 状态类及模板字符串拼接前缀（如 `hy-input__${shape}`、bem()）覆盖的类名由运行时动态生成，已跳过验证；仅在 `@keyframes` 内消费的变量会被计为失效（此类本身跨端不生效）。
- 插槽检测以 web-types.json 声明为基准，动态 `:name` 插槽出口标记为疑似。
- 本脚本不依赖运行时环境，如需交互级验证可结合 H5 端 uni-automator 补充。