import {useQuery, useMutation, useQueryClient} from "@tanstack/react-query";
import {PaginatedSuppliers, Supplier} from "@/interfaces";
import {AxiosError} from "axios";
import {supplierApi} from "@/lib";

// Obtener todos los proveedores
export const useSuppliers = (params?: {
  search?: string;
  page?: number;
  limit?: number;
}) => {
  const {search, page = 1, limit = 10} = params || {};

  return useQuery<PaginatedSuppliers>({
    queryKey: ["suppliers", search || "", page, limit],
    queryFn: () =>
      supplierApi.getAll({search, page, limit}).then((res) => res.data),
    staleTime: 1000 * 60 * 5,
  });
};
export const useSuppliersFlat = (params?: {
  search?: string;
  page?: number;
  limit?: number;
}) => {
  const queryResult = useSuppliers(params);
  const {data} = queryResult;

  return {
    ...queryResult,
    suppliers: data?.data || [],
    total: data?.total || 0,
    totalPages: data?.totalPages || 1,
    currentPage: data?.currentPage || 1,
  };
};

// Crear un nuevo proveedor
export const useCreateSupplier = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: Partial<Supplier>) =>
      supplierApi.create(data).then((res) => res.data),
    onSuccess: () => {
      // Invalidar y refetch de suppliers
      queryClient.invalidateQueries({queryKey: ["suppliers"]});
    },
    onError: (error: AxiosError) => {},
  });
};
