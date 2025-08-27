"use client";
import {
  addToast,
  Button,
  Form,
  Input,
  Select,
  SelectItem,
  Switch,
} from "@heroui/react";
import {useRouter} from "next/navigation";
import {useState} from "react";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {CreateProductFormData, createProductSchema} from "@/schemas";
import {useCategoriesFlat, useCreateProduct, useSuppliersFlat} from "@/hooks";
import {AxiosError} from "axios";

export const NewProductForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const createProduct = useCreateProduct();
  const router = useRouter();

  const {categories = [], isLoading: isLoadingCategories} = useCategoriesFlat({
    limit: 100,
  });

  const {suppliers = [], isLoading: isLoadingSuppliers} = useSuppliersFlat({
    limit: 100,
  });

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: {errors},
  } = useForm<CreateProductFormData>({
    resolver: zodResolver(createProductSchema),
    defaultValues: {
      isActive: true,
      barcode: undefined,
      description: undefined,
      price: undefined,
      stock: undefined,
    },
  });

  const cleanFormData = (data: CreateProductFormData): Partial<any> => {
    const cleaned: Record<string, any> = {};

    Object.keys(data).forEach((key) => {
      const value = (data as Record<string, any>)[key];
      if (value !== null && value !== undefined && value !== "") {
        cleaned[key] = value;
      }
    });

    return cleaned;
  };

  const onSubmit = async (data: CreateProductFormData) => {
    try {
      setIsSubmitting(true);
      const cleanData = cleanFormData(data);
      await createProduct.mutateAsync(cleanData);
      addToast({
        description: "Producto creado exitosamente",
        color: "success",
      });
      router.push("/dashboard/products");
    } catch (error) {
      if (error instanceof AxiosError) {
        if (error.response?.data?.error === "UniqueConstraintViolation") {
          addToast({
            description: "El producto con ese código de barras ya existe",
            color: "danger",
          });
        } else {
          addToast({
            description: `Error: ${error.response?.data?.message || "Error al crear el producto"}`,
            color: "danger",
          });
        }
      } else {
        addToast({
          description: "Error al crear el producto, intente de nuevo",
          color: "danger",
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Form
      validationBehavior="aria"
      className="w-full lg:w-1/2 p-0 sm:p-5 flex flex-col gap-3 border-border border-solid border-2 rounded dark:border-border-dark"
      onSubmit={handleSubmit(onSubmit)}
    >
      <p className="text-lg font-semibold p-2">Información del producto</p>

      <Input
        variant="bordered"
        isInvalid={!!errors.barcode}
        errorMessage={errors.barcode?.message}
        label="Código de barras"
        placeholder="Introduce el código de barras del producto"
        type="text"
        {...register("barcode")}
      />

      <Input
        variant="bordered"
        isRequired
        isInvalid={!!errors.name}
        errorMessage={errors.name?.message}
        label="Nombre"
        placeholder="Introduce el nombre del producto"
        type="text"
        {...register("name")}
      />

      <Input
        variant="bordered"
        isInvalid={!!errors.description}
        errorMessage={errors.description?.message}
        label="Descripción"
        placeholder="Introduce la descripción del producto"
        type="text"
        {...register("description")}
      />

      <Input
        variant="bordered"
        isInvalid={!!errors.price}
        errorMessage={errors.price?.message}
        label="Precio"
        startContent={
          <div className="pointer-events-none flex items-center">
            <span className="text-default-400 text-small">Bs</span>
          </div>
        }
        placeholder="0.00"
        type="number"
        step="0.01"
        {...register("price", {
          setValueAs: (value) => {
            if (value === "" || value === null || value === undefined) {
              return undefined;
            }
            const num = parseFloat(value);
            return isNaN(num) ? undefined : num;
          },
        })}
      />

      <Input
        variant="bordered"
        isInvalid={!!errors.stock}
        errorMessage={errors.stock?.message}
        label="Cantidad de existencias"
        placeholder="0"
        type="number"
        {...register("stock", {
          setValueAs: (value) => {
            if (value === "" || value === null || value === undefined) {
              return undefined;
            }
            const num = parseInt(value, 10);
            return isNaN(num) ? undefined : num;
          },
        })}
      />

      <Select
        variant="bordered"
        classNames={{listbox: "overflow-y-auto max-h-[256px]"}}
        showScrollIndicators
        isInvalid={!!errors.categoryId}
        errorMessage={errors.categoryId?.message}
        isLoading={isLoadingCategories}
        {...register("categoryId", {
          setValueAs: (value) => (value === "" ? undefined : value),
        })}
        label="Selecciona la categoría"
      >
        {categories.map((category) => (
          <SelectItem key={category.id}>{category.name}</SelectItem>
        ))}
      </Select>

      <Select
        variant="bordered"
        classNames={{listbox: "overflow-y-auto max-h-[256px]"}}
        showScrollIndicators
        isInvalid={!!errors.supplierId}
        errorMessage={errors.supplierId?.message}
        isLoading={isLoadingSuppliers}
        {...register("supplierId", {
          setValueAs: (value) => (value === "" ? undefined : value),
        })}
        label="Selecciona el proveedor"
      >
        {suppliers.map((supplier) => (
          <SelectItem key={supplier.id}>{supplier.name}</SelectItem>
        ))}
      </Select>

      <div className="w-full flex justify-center mt-2 font-semibold">
        <Switch
          isSelected={watch("isActive") ?? true}
          onValueChange={(checked) => setValue("isActive", checked)}
        >
          Producto activo
        </Switch>
      </div>

      <Button
        isLoading={isSubmitting}
        type="submit"
        className="w-full bg-primary text-primary-foreground font-semibold"
        disabled={isLoadingCategories || isLoadingSuppliers || isSubmitting}
      >
        Crear producto
      </Button>
    </Form>
  );
};
