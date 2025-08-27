import {PaginatedResponse} from "./pagination";

export interface Category {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
}
export type PaginatedCategories = PaginatedResponse<Category>;
