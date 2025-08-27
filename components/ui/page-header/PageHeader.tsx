"use client";

import {Input} from "@heroui/input";
import {Search, Plus} from "lucide-react";
import Link from "next/link";
import {ReactNode} from "react";

interface Props {
  title: string;
  icon: ReactNode;
  createHref: string;
  createText: string;
  searchTerm?: string;
  onSearchChange?: (value: string) => void;
  searchPlaceholder?: string;
}

export function PageHeader({
  title,
  icon,
  createHref,
  createText,
  searchTerm = "",
  onSearchChange,
  searchPlaceholder = "Buscar...",
}: Props) {
  return (
    <div className="w-full flex flex-col gap-5 border-border border-solid border-2 rounded p-5 dark:border-border-dark">
      <div className="flex flex-col gap-2 sm:items-center sm:justify-between sm:flex-row">
        <div className="flex flex-row gap-2 items-center">
          {icon}
          <h2 className="text-lg font-semibold">{title}</h2>
        </div>
        <Link
          href={createHref}
          className="flex flex-row gap-1 items-center bg-primary p-2 rounded text-primary-foreground transition-transform duration-200 hover:scale-102"
        >
          <Plus size={20} />
          <p className="text-xs font-bold">{createText}</p>
        </Link>
      </div>

      {onSearchChange && (
        <Input
          variant="faded"
          placeholder={searchPlaceholder}
          type="text"
          value={searchTerm}
          onChange={(e) => {
            onSearchChange(e.target.value);
          }}
          startContent={<Search size={20} color="gray" />}
        />
      )}
    </div>
  );
}
