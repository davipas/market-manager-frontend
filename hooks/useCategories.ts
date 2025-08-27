import {useQuery, useMutation, useQueryClient} from "@tanstack/react-query";
import {categoryApi} from "@/lib/api/categories";
import {Category, PaginatedCategories} from "@/interfaces";
import {AxiosError} from "axios";

// Obtener todas las categorías
export const useCategories = (params?: {
  search?: string;
  page?: number;
  limit?: number;
}) => {
  const {search, page = 1, limit = 10} = params || {};

  return useQuery<PaginatedCategories>({
    queryKey: ["categories", search || "", page, limit],
    queryFn: () =>
      categoryApi.getAll({search, page, limit}).then((res) => res.data),
    staleTime: 1000 * 60 * 5,
  });
};
export const useCategoriesFlat = (params?: {
  search?: string;
  page?: number;
  limit?: number;
}) => {
  const queryResult = useCategories(params);
  const {data} = queryResult;

  return {
    ...queryResult,
    categories: data?.data || [],
    total: data?.total || 0,
    totalPages: data?.totalPages || 1,
    currentPage: data?.currentPage || 1,
  };
};

// // Obtener una categoría por ID
// export const useCategory = (id: string) => {
//   return useQuery({
//     queryKey: ["categories", id],
//     queryFn: () => categoryApi.getById(id).then((res) => res.data),
//     enabled: !!id, // Solo ejecutar si hay ID
//   });
// };

// Crear una nueva categoría
export const useCreateCategory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: Partial<Category>) =>
      categoryApi.create(data).then((res) => res.data),
    onSuccess: () => {
      // Invalidar y refetch de categorías
      queryClient.invalidateQueries({queryKey: ["categories"]});
    },
    onError: (error: AxiosError) => {
      // console.error("Error creating category:", error.response?.data);
    },
  });
};

// // Actualizar una categoría
// export const useUpdateCategory = () => {
//   const queryClient = useQueryClient();

//   return useMutation({
//     mutationFn: ({id, data}: {id: string; data: Partial<Category>}) =>
//       categoryApi.update(id, data).then((res) => res.data),
//     onSuccess: (updatedCategory) => {
//       // Invalidar queries relacionadas
//       queryClient.invalidateQueries({queryKey: ["categories"]});
//       queryClient.invalidateQueries({
//         queryKey: ["categories", updatedCategory.id],
//       });
//     },
//     onError: (error) => {
//       console.error("Error updating category:", error);
//     },
//   });
// };

// // Eliminar una categoría
// export const useDeleteCategory = () => {
//   const queryClient = useQueryClient();

//   return useMutation({
//     mutationFn: (id: string) => categoryApi.delete(id).then((res) => res.data),
//     onSuccess: () => {
//       // Invalidar y refetch de categorías
//       queryClient.invalidateQueries({queryKey: ["categories"]});
//     },
//     onError: (error) => {
//       console.error("Error deleting category:", error);
//     },
//   });
