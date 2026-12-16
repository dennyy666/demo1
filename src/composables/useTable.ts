import { onMounted, reactive, ref, type Ref } from 'vue'

/* ==================== 类型 ==================== */

export interface PageQuery {
  page: number
  pageSize: number
}

export interface FetchResult<T> {
  list: T[]
  total: number
}

/**
 * 请求函数签名：
 * - 一定包含 page / pageSize
 * - Q 为业务筛选参数，由调用方决定字段
 * 注意：Q 中不要重复声明 page / pageSize
 */
export type TableFetcher<T, Q extends Record<string, any>> = (
  params: PageQuery & Q
) => Promise<FetchResult<T>>

export interface UseTableOptions<T, Q extends Record<string, any>> {
  /** 是否在 onMounted 自动请求，默认 true */
  immediate?: boolean
  /** 默认页码，默认 1 */
  defaultPage?: number
  /** 默认每页条数，默认 20 */
  defaultPageSize?: number
  /** 默认筛选参数，reset() 时恢复为这份快照 */
  defaultParams?: Partial<Q>
  /** 请求成功回调（可用于数据后处理） */
  onSuccess?: (res: FetchResult<T>) => void
  /** 请求失败回调；未提供时默认 console.error */
  onError?: (err: unknown) => void
}

export interface UseTableReturn<T, Q extends Record<string, any>> {
  /** 包含 page / pageSize 与业务筛选字段，直接用于 v-model 绑定 */
  query: PageQuery & Q
  /** 当前页数据 */
  list: Ref<T[]>
  /** 总条数 */
  total: Ref<number>
  /** 加载态 */
  loading: Ref<boolean>
  /** 按当前 query 发起请求（并发竞态已处理） */
  fetchList: () => Promise<void>
  /** 语义等价 fetchList，便于语义化调用 */
  refresh: () => Promise<void>
  /** 重置分页 + 清空自定义参数 + 重新请求 */
  reset: () => Promise<void>
}

/* ==================== 实现 ==================== */

export function useTable<T, Q extends Record<string, any> = Record<string, any>>(
  fetcher: TableFetcher<T, Q>,
  options: UseTableOptions<T, Q> = {}
): UseTableReturn<T, Q> {
  const {
    immediate = true,
    defaultPage = 1,
    defaultPageSize = 20,
    defaultParams,
    onSuccess,
    onError,
  } = options

  // 初始筛选参数快照，供 reset() 恢复
  const initialParams: Partial<Q> = Object.assign({}, defaultParams)

  // query 是 reactive：v-model:page="query.page" 可直接绑定
  const query = reactive<PageQuery & Q>({
    page: defaultPage,
    pageSize: defaultPageSize,
    ...initialParams,
  } as PageQuery & Q)

  const list = ref<T[]>([]) as Ref<T[]>
  const total = ref(0)
  const loading = ref(false)

  // 请求序号：用于丢弃过期响应，解决"先发后至"竞态
  let reqId = 0

  async function fetchList(): Promise<void> {
    const current = ++reqId
    loading.value = true
    try {
      const res = await fetcher({ ...(query as PageQuery & Q) })
      // 过期响应直接丢弃，不覆盖新数据
      if (current !== reqId) return
      list.value = res.list
      total.value = res.total
      onSuccess?.(res)
    } catch (err) {
      if (current !== reqId) return
      if (onError) onError(err)
      else console.error('[useTable] fetch failed:', err)
    } finally {
      // 只有最新一次请求才关闭 loading
      if (current === reqId) loading.value = false
    }
  }

  async function refresh(): Promise<void> {
    return fetchList()
  }

  async function reset(): Promise<void> {
    query.page = defaultPage
    query.pageSize = defaultPageSize
    // 清空所有非分页字段，再恢复默认参数
    for (const key of Object.keys(query)) {
      if (key === 'page' || key === 'pageSize') continue
      delete (query as Record<string, any>)[key]
    }
    if (Object.keys(initialParams).length) {
      Object.assign(query, initialParams)
    }
    return fetchList()
  }

  if (immediate) {
    onMounted(fetchList)
  }

  return {
    query: query as PageQuery & Q,
    list,
    total,
    loading,
    fetchList,
    refresh,
    reset,
  }
}