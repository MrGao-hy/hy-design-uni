/**
 * 工具函数相关公共类型
 */

/** 基础值类型集合 */
export type Primitive = string | number | boolean | null | undefined | symbol | bigint

/** 深度合并参数类型 */
export type DeepMergeable = Record<string, any>

/**
 * 节点查询返回数据类型
 * T 为 true 时返回节点数组，否则返回单个节点
 */
export type RectResultType<T extends boolean> = T extends true ? UniApp.NodeInfo[] : UniApp.NodeInfo
