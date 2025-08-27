"use client";

import {CustomTable} from "@/components/ui/custom-table/CustomTable";
import {useProductsFlat} from "@/hooks";
import {Product, TableColumn} from "@/interfaces";
import {currencyFormat} from "@/utils/currency-format";
import {CircularProgress} from "@heroui/react";
import clsx from "clsx";
import {useRouter} from "next/navigation";

const productColumns: TableColumn<Product>[] = [
  {
    key: "barcode",
    label: "Codigo de barras",
    align: "center",
    render: (item) => {
      return <span> {item.barcode || "-"}</span>;
    },
  },
  {key: "name", label: "Producto"},
  {
    key: "description",
    label: "Descripción",
    align: "center",
    render: (item) => {
      return <span> {item.description || "-"}</span>;
    },
  },
  {
    key: "price",
    label: "Precio",
    align: "center",

    render: (item) => {
      return <span> {currencyFormat(item.price)}</span>;
    },
  },
  {
    key: "stock",
    align: "center",
    label: "Cantidad en stock",
  },
  {
    key: "category",
    align: "center",
    label: "Categoría",
    render: (item) => {
      return <span> {item.category?.name || "-"}</span>;
    },
  },
  {
    key: "supplier",
    align: "center",
    label: "Proveedor",
    render: (item) => {
      return <span> {item.supplier?.name || "-"}</span>;
    },
  },

  {key: "actions", label: "Acciones", align: "center"},
];

interface Props {
  page: number;
  limit: number;
  onPageChange: (page: number) => void;
  searchTerm: string;
}

export const ProductsTable = ({
  searchTerm,
  page,
  limit,
  onPageChange,
}: Props) => {
  const router = useRouter();
  const {products, totalPages, currentPage, isLoading} = useProductsFlat({
    search: searchTerm,
    page,
    limit,
  });
  const onEdit = (id: string) => {
    router.push(`/product/${id}/edit`);
  };
  const onView = (id: string) => {
    router.push(`/product/${id}`);
  };
  if (isLoading)
    return (
      <div className="flex justify-center items-center">
        <CircularProgress aria-label="cargando" />
      </div>
    );
  return (
    <CustomTable
      data={products}
      msg={
        products.length > 0 ? "Hay productos" : "No se encontraron productos"
      }
      totalPages={totalPages}
      columns={productColumns}
      onEdit={onEdit}
      currentPage={currentPage}
      onPageChange={onPageChange}
      // onDelete={deleteProduct}
      onView={onView}
    />
  );
};
