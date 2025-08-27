import {PaginatedProducts, Product} from "@/interfaces";
import {apiClient} from "./client";

export const productApi = {
  getAll: (params?: {search?: string; page?: number; limit?: number}) =>
    apiClient.get<PaginatedProducts>("/products", {params}),
  getById: (id: string) => apiClient.get<Product>(`/products/${id}`),
  create: (data: Partial<Product>) =>
    apiClient.post<Product>("/products", data),
  update: (id: string, data: Partial<Product>) =>
    apiClient.patch<Product>(`/products/${id}`, data),
  delete: (id: string) => apiClient.delete(`/products/${id}`),
};
