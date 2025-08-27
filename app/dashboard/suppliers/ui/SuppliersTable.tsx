"use client";
import {CustomTable} from "@/components/ui/custom-table/CustomTable";
import {useSuppliersFlat} from "@/hooks";
import {Supplier, TableColumn} from "@/interfaces";
import {CircularProgress} from "@heroui/react";
import {useRouter} from "next/navigation";

const supplierColumns: TableColumn<Supplier>[] = [
  {
    key: "name",
    label: "Nombre del proveedor",
    align: "center",
  },
  {
    key: "email",
    label: "Correo electrónico",
    align: "center",
    render: (row: Supplier) => (row.email ? row.email : "-"),
  },
  {
    key: "phone",
    label: "Celular",
    align: "center",
    render: (row: Supplier) => (row.phone ? row.phone : "-"),
  },
  {
    key: "address",
    label: "Dirección",
    align: "center",
    render: (row: Supplier) => (row.address ? row.address : "-"),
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

export const SuppliersTable = ({
  searchTerm,
  page,
  limit,
  onPageChange,
}: Props) => {
  const router = useRouter();

  const {suppliers, totalPages, currentPage, isLoading} = useSuppliersFlat({
    search: searchTerm,
    page,
    limit,
  });

  const onEdit = (id: string) => {
    router.push(`/supplier/${id}/edit`);
  };
  const onView = (id: string) => {
    router.push(`/supplier/${id}`);
  };
  if (isLoading)
    return (
      <div className="flex justify-center items-center">
        <CircularProgress aria-label="Cargando" />
      </div>
    );
  return (
    <CustomTable
      data={suppliers}
      msg={
        suppliers.length > 0
          ? "Hay proveedores"
          : "No se encontraron proveedores"
      }
      totalPages={totalPages}
      columns={supplierColumns}
      onEdit={onEdit}
      currentPage={currentPage}
      onPageChange={onPageChange}
      // onDelete={deleteProduct}
      onView={onView}
    />
  );
};
