// schemas/product.schema.ts
import {z} from "zod";

export const createProductSchema = z.object({
  barcode: z
    .string()
    .max(150, "El código de barras debe tener máximo 150 caracteres")
    .optional()
    .nullable(),

  name: z
    .string()
    .min(1, "El nombre es requerido")
    .max(255, "El nombre debe tener máximo 255 caracteres"),

  description: z
    .string()
    .max(255, "El nombre debe tener máximo 255 caracteres")
    .optional()
    .nullable(),

  price: z
    .number()
    .min(0, "El precio no puede ser negativo")
    .optional()
    .nullable(),

  stock: z
    .number()
    .min(0, "El stock no puede ser negativo")
    .optional()
    .nullable(),

  isActive: z.boolean(),

  categoryId: z.uuid("La categoría debe ser válida").optional().nullable(),

  supplierId: z.uuid("El proveedor debe ser válido").optional().nullable(),
});

// Schema para actualización
export const updateProductSchema = createProductSchema.partial();

// Tipos
export type CreateProductFormData = z.infer<typeof createProductSchema>;
export type UpdateProductFormData = z.infer<typeof updateProductSchema>;
