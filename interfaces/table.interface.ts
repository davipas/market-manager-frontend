export interface TableColumn<T> {
  key: keyof T | "actions"; // La clave debe ser una propiedad del tipo T o "actions"
  label: string; // El nombre de la columna
  align?: "start" | "center" | "end"; // Alineación opcional
  render?: (item: T) => React.ReactNode; // Función opcional para personalizar la renderización
}

export interface TableProps<T> {
  data: T[]; // Los datos de la tabla
  columns: TableColumn<T>[]; // Las columnas configuradas
  totalPages?: number; // Paginación
  currentPage: number;
  onPageChange: (page: number) => void; // Función para cambiar la página
  msg?: string; // Mensaje para cuando no hay datos
  onDelete?: (id: string) => Promise<DeleteResponse>; // Función para eliminar un elemento
  onEdit?: (id: string) => void; // Función para editar un elemento
  onView?: (id: string) => void; // Función para ver un elemento
}
interface DeleteResponse {
  ok: boolean; // Indica si la operación fue exitosa
  msg: string; // Mensaje descriptivo
}
