"use client";
import {CustomTable} from "@/components/ui/custom-table/CustomTable";
import {useCategories, useCategoriesFlat} from "@/hooks";
import {Category, TableColumn} from "@/interfaces";
import {CircularProgress} from "@heroui/react";
import {useRouter} from "next/navigation";

const categoryColumns: TableColumn<Category>[] = [
  {
    key: "name",
    label: "Nombre de la categoría",
    align: "center",
  },
  {
    key: "createdAt",
    label: "Creado el",
    align: "center",
  },
  {key: "actions", label: "Acciones", align: "center"},
];

interface Props {
  page: number;
  limit: number;
  onPageChange: (page: number) => void;
  searchTerm: string;
}

export const CategoriesTable = ({
  searchTerm,
  page,
  limit,
  onPageChange,
}: Props) => {
  const router = useRouter();

  const {categories, totalPages, currentPage, isLoading} = useCategoriesFlat({
    search: searchTerm,
    page,
    limit,
  });

  const onEdit = (id: string) => {
    router.push(`/category/${id}/edit`);
  };
  const onView = (id: string) => {
    router.push(`/category/${id}`);
  };
  if (isLoading)
    return (
      <div className="flex justify-center items-center">
        <CircularProgress aria-label="cargando" />
      </div>
    );
  return (
    <CustomTable
      data={categories}
      msg={
        categories.length > 0
          ? "Hay categorias"
          : "No se encontraron categorías"
      }
      totalPages={totalPages}
      columns={categoryColumns}
      onEdit={onEdit}
      currentPage={currentPage}
      onPageChange={onPageChange}
      // onDelete={deleteProduct}
      onView={onView}
    />
  );
};
