import {ArrowLeft, ShoppingBasket, Truck} from "lucide-react";
import Link from "next/link";
import {FormHeader, PageHeader} from "@/components";
import {NewSupplierForm} from "./ui/NewSupplierForm";

export default async function NewSupplierPage() {
  return (
    <div className="p-5">
      <div className="flex flex-col gap-5 items-center">
        <FormHeader
          backHref="/dashboard/suppliers"
          backLabel="Volver a la página de proveedores"
          title="Crear nuevo proveedor"
          subtitle="Introduzca los detalles del nuevo proveedor"
          icon={<Truck size={24} className="text-primary" />}
        />
        <NewSupplierForm />
      </div>
    </div>
  );
}
