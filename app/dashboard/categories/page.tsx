"use client";

import {Folder} from "lucide-react";
import {CategoriesTable} from "./ui/CategoriesTable";
import {useEffect, useState} from "react";
import {PageHeader} from "@/components";

export default function CategoriesPage() {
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
        title="Manejo de categorías"
        icon={<Folder size={24} />}
        createHref={"/dashboard/category/new"}
        createText={"Crear categoría"}
        searchTerm={searchTerm}
        onSearchChange={handleSearchChange}
        searchPlaceholder={"Buscar categoría por nombre"}
      />
      <CategoriesTable
        searchTerm={debouncedSearchTerm}
        page={page}
        limit={limit}
        onPageChange={onPageChange}
      />
    </div>
  );
}
