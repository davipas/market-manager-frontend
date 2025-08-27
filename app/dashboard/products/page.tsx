"use client";
import {ShoppingBasket} from "lucide-react";
import {ProductsTable} from "./ui/ProductsTable";
import {PageHeader} from "@/components";
import {useEffect, useState} from "react";

export default function ProductsPage() {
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
        title="Manejo de productos"
        icon={<ShoppingBasket size={24} />}
        createHref={"/dashboard/product/new"}
        createText={"Crear producto"}
        searchTerm={searchTerm}
        onSearchChange={handleSearchChange}
        searchPlaceholder={"Buscar producto por nombre o código de barras"}
      />
      <ProductsTable
        searchTerm={debouncedSearchTerm}
        page={page}
        limit={limit}
        onPageChange={onPageChange}
      />
    </div>
  );
}
