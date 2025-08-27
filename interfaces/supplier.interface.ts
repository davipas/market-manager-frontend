import {PaginatedResponse} from "./pagination";

export interface Supplier {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  address: string | null;
  createdAt: string;
  updatedAt: string;
}
export type PaginatedSuppliers = PaginatedResponse<Supplier>;
