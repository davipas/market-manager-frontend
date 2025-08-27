"use client";
import {addToast, Button, Form, Input, Textarea} from "@heroui/react";

import {useState} from "react";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {CreateSupplierFormData, createSupplierSchema} from "@/schemas";
import {useRouter} from "next/navigation";
import {useCreateSupplier} from "@/hooks";
import {AxiosError} from "axios";

export const NewSupplierForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const createSupplier = useCreateSupplier();

  const router = useRouter();

  const {
    register,
    handleSubmit,
    reset,
    formState: {errors},
  } = useForm<CreateSupplierFormData>({
    resolver: zodResolver(createSupplierSchema),
  });
  const onSubmit = async (data: CreateSupplierFormData) => {
    try {
      setIsSubmitting(true);
      // await new Promise((resolve) => setTimeout(resolve, 2000));
      await createSupplier.mutateAsync(data);
      addToast({
        description: "Proveedor creado exitosamente",
        color: "success",
      });
      reset();
    } catch (error) {
      if (error instanceof AxiosError) {
        if (error.response?.data.error == "UniqueConstraintViolation") {
          addToast({
            description: "El proveedor ya existe",
            color: "danger",
          });
        }
      } else {
        addToast({
          description: "Error al crear el proveedor, intente de nuevo",
          color: "danger",
        });
      }
    } finally {
      setIsSubmitting(false);
    }
    router.replace("/dashboard/suppliers");
  };

  return (
    <Form
      validationBehavior="aria"
      className="w-full lg:w-1/2 p-0 sm:p-5 flex flex-col gap-3 border-border border-solid border-2 rounded dark:border-border-dark"
      onSubmit={handleSubmit(onSubmit)}
    >
      <p className="text-lg font-semibold p-2">Información del proveedor</p>
      <Input
        variant="bordered"
        isRequired
        isInvalid={!!errors.name}
        errorMessage={errors.name?.message}
        label="Nombre del proveedor"
        placeholder="Introduce el nombre del proveedor"
        type="text"
        {...register("name")}
      />
      <Input
        variant="bordered"
        isInvalid={!!errors.email}
        errorMessage={errors.email?.message}
        label="Correo electrónico"
        placeholder="Introduce el correo electrónico del proveedor"
        type="email"
        {...register("email", {
          setValueAs: (value) => (value === "" ? undefined : value),
        })}
      />
      <Input
        variant="bordered"
        isInvalid={!!errors.phone}
        errorMessage={errors.phone?.message}
        label="Teléfono"
        placeholder="Introduce el teléfono del proveedor"
        type="tel"
        {...register("phone", {
          setValueAs: (value) => (value === "" ? undefined : value),
        })}
      />
      <Textarea
        variant="bordered"
        isInvalid={!!errors.address}
        errorMessage={errors.address?.message}
        label="Dirección"
        placeholder="Introduce la dirección del proveedor"
        type="text"
        {...register("address", {
          setValueAs: (value) => (value === "" ? undefined : value),
        })}
      />
      <Button
        isLoading={isSubmitting}
        type="submit"
        className="w-full bg-primary text-primary-foreground font-semibold"
      >
        Crear proveedor
      </Button>
    </Form>
  );
};
