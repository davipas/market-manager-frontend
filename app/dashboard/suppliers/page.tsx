"use client";

import {Folder} from "lucide-react";
import {SuppliersTable} from "./ui/SuppliersTable";
import {useEffect, useState} from "react";
import {PageHeader} from "@/components";

export default function SuppliersPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const onPageChange = (page: number) => {
    setPage(page);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchTerm]);
  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
    setPage(1);
  };
  return (
    <div className="flex flex-col gap-5">
      <PageHeader
        title="Manejo de proveedores"
        icon={<Folder size={24} />}
        createHref={"/dashboard/supplier/new"}
        createText={"Crear proveedor"}
        searchTerm={searchTerm}
        onSearchChange={handleSearchChange}
        searchPlaceholder={"Buscar proveedor por nombre"}
      />
      <SuppliersTable
        searchTerm={debouncedSearchTerm}
        page={page}
        limit={limit}
        onPageChange={onPageChange}
      />
    </div>
  );
}
