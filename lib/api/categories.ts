import {Category, PaginatedCategories, PaginationParams} from "@/interfaces";
import {apiClient} from "./client";

export const categoryApi = {
  getAll: (params?: {search?: string; page?: number; limit?: number}) =>
    apiClient.get<PaginatedCategories>("/categories", {params}),
  getById: (id: string) => apiClient.get<Category>(`/categories/${id}`),
  searchByName: (name: string, params?: {limit?: number; offset?: number}) =>
    apiClient.get<Category[]>("/categories/search", {
      params: {name, ...params},
    }),
  create: (data: Partial<Category>) =>
    apiClient.post<Category>("/categories", data),
  update: (id: string, data: Partial<Category>) =>
    apiClient.patch<Category>(`/categories/${id}`, data),
  delete: (id: string) => apiClient.delete(`/categories/${id}`),
};
