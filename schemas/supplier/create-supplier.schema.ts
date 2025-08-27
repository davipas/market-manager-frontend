// schemas/supplier.schema.ts
import {z} from "zod";

export const createSupplierSchema = z.object({
  name: z
    .string()
    .min(1, "El nombre es requerido")
    .max(150, "El nombre debe tener máximo 150 caracteres"),

  email: z
    .email("Email inválido")
    .max(100, "El email debe tener máximo 100 caracteres")
    .optional()
    .nullable(),

  phone: z
    .string()
    .max(20, "El teléfono debe tener máximo 20 caracteres")
    .regex(/^[\+]?[0-9\s\-\(\)]{7,20}$/, "Teléfono inválido")
    .optional()
    .nullable(),

  address: z.string().optional().nullable(),
});

export const updateSupplierSchema = createSupplierSchema.partial();

export type CreateSupplierFormData = z.infer<typeof createSupplierSchema>;
export type UpdateSupplierFormData = z.infer<typeof updateSupplierSchema>;
