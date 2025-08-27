"use client";
import {
  Table as HeroTable,
  TableHeader,
  TableColumn as HeroTableColumn,
  TableBody,
  TableRow,
  TableCell,
  Tooltip,
  useDisclosure,
  addToast,
} from "@heroui/react";
import {useCallback, useState} from "react";

import {TableProps} from "@/interfaces";
import {CustomModal} from "../custom-modal/CustomModal";
import {PaginationWithControls} from "./PaginationWithControls";
import {Eye, Pencil, Trash} from "lucide-react";

export const CustomTable = <T extends {id: string}>({
  data,
  columns,
  totalPages,
  currentPage,
  msg,
  onDelete,
  onEdit,
  onView,
  onPageChange,
}: TableProps<T>) => {
  // delete modal
  const {isOpen, onOpen, onOpenChange} = useDisclosure();
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);

  const handleDelete = async () => {
    if (selectedItemId && onDelete) {
      const result = await onDelete(selectedItemId);
      if (!result.ok) {
        addToast({
          description: result.msg,
          color: "danger",
        });
        setSelectedItemId(null);
        return;
      }
      addToast({
        description: result.msg,
        color: "success",
      });
      setSelectedItemId(null);
    }
  };

  // Renderizar celdas
  const renderCell = useCallback(
    (item: T, columnKey: keyof T | "actions") => {
      const column = columns.find((col) => col.key === columnKey);
      if (!column) return null;

      // Si hay una función personalizada para renderizar, usarla
      if (column.render) {
        return column.render(item);
      }
      if (columnKey === "actions") {
        return (
          <div className="flex items-center gap-2 justify-center">
            {onView && (
              <Tooltip content="Ver">
                <button
                  onClick={() => onView(item.id)}
                  className="text-lg text-primary cursor-pointer active:opacity-50"
                >
                  <Eye size={16} />
                </button>
              </Tooltip>
            )}
            {onEdit && (
              <Tooltip content="Editar">
                <button
                  onClick={() => onEdit(item.id)}
                  className="text-lg text-primary cursor-pointer active:opacity-50"
                >
                  <Pencil size={16} />
                </button>
              </Tooltip>
            )}
            {onDelete && (
              <Tooltip color="danger" content="Eliminar">
                <button
                  onClick={() => {
                    setSelectedItemId(item.id);
                    onOpen();
                  }}
                  className="text-lg text-danger cursor-pointer active:opacity-50"
                >
                  <Trash size={20} />
                </button>
              </Tooltip>
            )}
          </div>
        );
      }

      // Renderizar el valor por defecto
      const cellValue = item[columnKey] as React.ReactNode;
      return <div>{cellValue}</div>;
    },
    [columns],
  );

  return (
    <>
      <CustomModal
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        onActionButtonClick={handleDelete}
        modalTitle="Eliminar elemento"
        modalBody="¿Estás seguro de que quieres eliminar este elemento?"
        actionButtonLabel="Eliminar"
      />
      <HeroTable
        isStriped
        // removeWrapper
        shadow="lg"
        classNames={{
          base: "border-border border-solid border-2 rounded-2xl dark:border-border-dark",
          th: "font-semibold text-md text-foreground dark:text-foreground-dark",
          wrapper: "bg-sidebar-accent dark:bg-transparent",
        }}
        aria-label="Tabla de productos"
        bottomContent={
          totalPages && totalPages > 0 ? (
            <PaginationWithControls
              totalPages={totalPages}
              currentPage={currentPage}
              onPageChange={onPageChange}
            />
          ) : null
        }
      >
        <TableHeader columns={columns}>
          {(column) => (
            <HeroTableColumn
              key={column.key.toString()}
              align={column.align || "start"}
            >
              {column.label}
            </HeroTableColumn>
          )}
        </TableHeader>
        <TableBody items={data} emptyContent={msg}>
          {(item) => (
            <TableRow key={item.id}>
              {columns.map((column) => (
                <TableCell key={column.key.toString()}>
                  {renderCell(item, column.key)}
                </TableCell>
              ))}
            </TableRow>
          )}
        </TableBody>
      </HeroTable>
    </>
  );
};
