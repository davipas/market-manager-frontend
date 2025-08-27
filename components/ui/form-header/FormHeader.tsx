"use client";
import {ArrowLeft} from "lucide-react";
import Link from "next/link";

interface Props {
  backHref: string;
  backLabel: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  backIcon?: React.ReactNode;
  className?: string;
}

export const FormHeader: React.FC<Props> = ({
  backHref,
  backLabel,
  title,
  subtitle,
  icon,
  backIcon = <ArrowLeft size={16} />,
  className = "",
}) => {
  return (
    <div
      className={`flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between ${className}`}
    >
      <Link
        href={backHref}
        className="flex flex-row gap-1 items-center hover:opacity-80 transition-opacity w-fit"
      >
        {backIcon}
        <p className="text-sm font-semibold">{backLabel}</p>
      </Link>

      <div className="flex flex-col gap-1">
        <div className="flex flex-row gap-2 items-center">
          {icon}
          <h1 className="text-xl font-semibold">{title}</h1>
        </div>
        <p className="text-sm text-muted-foreground">{subtitle}</p>
      </div>
    </div>
  );
};
