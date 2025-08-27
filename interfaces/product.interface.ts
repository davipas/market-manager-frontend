// types/product.ts o interfaces/product.ts

import {Category} from "./category.interface";
import {PaginatedResponse} from "./pagination";
import {Supplier} from "./supplier.interface";

export interface Product {
  id: string;
  barcode: string | null;
  name: string;
  description: string | null;
  price: number;
  stock: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;

  // Relations
  category?: Category | null;
  categoryId: string | null;

  supplier?: Supplier | null;
  supplierId: string | null;
}
export type PaginatedProducts = PaginatedResponse<Product>;
