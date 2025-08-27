import {useQuery, useMutation, useQueryClient} from "@tanstack/react-query";
import {PaginatedProducts, Product} from "@/interfaces";
import {AxiosError} from "axios";
import {productApi} from "@/lib";

// Obtener todos los productos
export const useProducts = (params?: {
  search?: string;
  page?: number;
  limit?: number;
}) => {
  const {search, page = 1, limit = 10} = params || {};

  return useQuery<PaginatedProducts>({
    queryKey: ["products", search || "", page, limit],
    queryFn: () =>
      productApi.getAll({search, page, limit}).then((res) => res.data),
    staleTime: 1000 * 60 * 5,
  });
};

export const useProductsFlat = (params?: {
  search?: string;
  page?: number;
  limit?: number;
}) => {
  const queryResult = useProducts(params);
  const {data} = queryResult;

  return {
    ...queryResult,
    products: data?.data || [],
    total: data?.total || 0,
    totalPages: data?.totalPages || 1,
    currentPage: data?.currentPage || 1,
  };
};

// Crear un nuevo proveedor
export const useCreateProduct = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: Partial<Product>) =>
      productApi.create(data).then((res) => res.data),
    onSuccess: () => {
      // Invalidar y refetch de products
      queryClient.invalidateQueries({queryKey: ["products"]});
    },
    onError: (error: AxiosError) => {},
  });
};
