"use client";
import {addToast, Button, Form, Input} from "@heroui/react";
import {useRouter} from "next/navigation";
import {useState} from "react";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {CreateCategoryFormData, createCategorySchema} from "@/schemas";
import {useCreateCategory} from "@/hooks";
import {AxiosError} from "axios";

export const NewCategoryForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const createCategory = useCreateCategory();
  const router = useRouter();
  const {
    register,
    handleSubmit,
    reset,
    formState: {errors},
  } = useForm<CreateCategoryFormData>({
    // mode: "onChange",
    resolver: zodResolver(createCategorySchema),
  });
  const onSubmit = async (data: CreateCategoryFormData) => {
    try {
      setIsSubmitting(true);
      // await new Promise((resolve) => setTimeout(resolve, 2000));
      await createCategory.mutateAsync(data);
      addToast({
        description: "Categoría creada exitosamente",
        color: "success",
      });
      reset();
    } catch (error) {
      if (error instanceof AxiosError) {
        if (error.response?.data.error == "UniqueConstraintViolation") {
          addToast({
            description: "La categoría ya existe",
            color: "danger",
          });
        }
      } else {
        addToast({
          description: "Error al crear la categoría, intente de nuevo",
          color: "danger",
        });
      }
    } finally {
      setIsSubmitting(false);
    }
    router.replace("/dashboard/categories");
  };
  return (
    <Form
      validationBehavior="aria"
      className="w-full lg:w-1/2 p-0 sm:p-5 flex flex-col gap-3 border-border border-solid border-2 rounded dark:border-border-dark"
      onSubmit={handleSubmit(onSubmit)}
    >
      <p className="text-lg font-semibold p-2">Información de la categoría</p>
      <Input
        isRequired
        isInvalid={!!errors.name}
        errorMessage={errors.name?.message}
        label="Nombre de la categoría"
        placeholder="Introduce el nombre de la categoría"
        type="text"
        {...register("name")}
        variant="bordered"
      />
      <Button
        isLoading={isSubmitting}
        type="submit"
        className="w-full bg-primary text-primary-foreground font-semibold"
      >
        Crear categoría
      </Button>
    </Form>
  );
};
