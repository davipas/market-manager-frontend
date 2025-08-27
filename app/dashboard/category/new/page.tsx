import {Folder} from "lucide-react";
import {NewCategoryForm} from "./ui/NewCategoryForm";
import {FormHeader} from "@/components";

export default async function NewCategoryPage() {
  return (
    <div className="p-5">
      <div className="flex flex-col gap-5 items-center">
        <FormHeader
          backHref="/dashboard/categories"
          backLabel="Volver a la página de categorías"
          title="Crear nueva categoría"
          subtitle="Introduzca los detalles de la nueva categoría"
          icon={<Folder size={24} className="text-primary" />}
        />
        <NewCategoryForm />
      </div>
    </div>
  );
}
