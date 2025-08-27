import {PaginatedSuppliers, Supplier} from "@/interfaces";
import {apiClient} from "./client";

export const supplierApi = {
  getAll: (params?: {search?: string; page?: number; limit?: number}) =>
    apiClient.get<PaginatedSuppliers>("/suppliers", {params}),
  getById: (id: string) => apiClient.get<Supplier>(`/suppliers/${id}`),
  create: (data: Partial<Supplier>) =>
    apiClient.post<Supplier>("/suppliers", data),
  update: (id: string, data: Partial<Supplier>) =>
    apiClient.patch<Supplier>(`/suppliers/${id}`, data),
  delete: (id: string) => apiClient.delete(`/suppliers/${id}`),
};
