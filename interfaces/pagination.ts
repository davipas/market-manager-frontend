export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  totalPages: number;
  currentPage?: number;
}

export interface PaginationParams {
  page?: number;
  limit?: number;
}
export interface SearchParams {
  searchTerm?: string;
  page?: number;
  limit?: number;
}
