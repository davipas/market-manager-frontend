import {ShoppingBasket} from "lucide-react";
import {NewProductForm} from "./ui/NewProductForm";
import {FormHeader} from "@/components";

export default async function NewProductPage() {
  return (
    <div className="p-5">
      <div className="flex flex-col gap-5 items-center">
        <FormHeader
          backHref="/dashboard/products"
          backLabel="Volver a la página de productos"
          title="Crear nuevo producto"
          subtitle="Introduzca los detalles del nuevo producto"
          icon={<ShoppingBasket size={24} className="text-primary" />}
        />
        <NewProductForm />
      </div>
    </div>
  );
}
