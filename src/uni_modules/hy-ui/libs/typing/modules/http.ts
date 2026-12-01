/**
 * HTTP 请求相关公共类型
 */

// Omit 掉父接口必填的 url 后重声明为可选（直接覆盖必填属性会触发 TS2430）
export interface HttpRequestConfig extends Omit<UniNamespace.RequestOptions, 'url'> {
    /** 请求基地址 */
    baseURL?: string
    /** 全局默认配置场景无需 url，单次请求时传入 */
    url?: string
}

export interface HttpResponse<T = any> {
    config: HttpRequestConfig
    statusCode: number
    cookies: Array<string>
    data: T
    errMsg: string
    header: AnyObject
}

export interface HttpInterceptorManager<V, E = V> {
    onFulfilled?: (config: V) => Promise<V> | V
}
