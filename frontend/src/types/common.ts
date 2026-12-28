export interface ApiResponse<T> {
  data: T
  message?: string
}

export interface ApiErrorResponse {
  message: string
  errors?: Record<string, string[]>
}

export interface PaginationMeta {
  currentPage: number
  lastPage: number
  perPage: number
  total: number
}
