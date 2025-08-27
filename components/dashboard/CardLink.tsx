"use client";
import Link from "next/link";

interface CardLinkProps {
  href: string;
  title: string;
  description: string;
  icon: React.ReactNode; // Cambiar a ReactNode
  className?: string;
}

export const CardLink: React.FC<CardLinkProps> = ({
  href,
  title,
  description,
  icon,
  className = "",
}) => {
  return (
    <Link
      href={href}
      className={`flex flex-row gap-2 sm:gap-5 rounded border-border border-solid border-2 p-5 
                 justify-center items-center transition-all duration-200 ease-in-out
                 hover:shadow-md hover:border-primary hover:scale-[1.02] cursor-pointer
                 ${className}`}
    >
      {icon}
      <div className="flex flex-col">
        <p className="text-medium font-bold ">{title}</p>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
    </Link>
  );
};
