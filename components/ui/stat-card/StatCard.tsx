"use client";
import {Card, CardBody, CardHeader} from "@heroui/react";
import Link from "next/link";
import {SVGProps} from "react";

interface Props {
  title: string;
  value: number | string;
  icon: React.ReactNode;
  colorClass?: string;
  href: string;
}

export const StatCard: React.FC<Props> = ({
  title,
  value,
  icon,
  colorClass,
  href,
}) => (
  <Link href={href}>
    <Card
      className="w-full sm:min-w-[300px] p-3 transition-all duration-300 ease-in-out transform bg-card dark:bg-card-dark dark:text-card-foreground-dark border-border border-solid border-2 dark:border-border-dark"
      shadow="lg"
      radius="md"
      isHoverable
    >
      <CardHeader className="flex gap-3">
        <div className="flex flex-row sm:flex-col lg:flex-row justify-between w-full items-center">
          <p className="text-2xl font-bold">{title}</p>
          <div className={`rounded-lg ${colorClass} p-2`}>{icon}</div>
        </div>
      </CardHeader>
      <CardBody>
        <p className="font-bold text-5xl">{value}</p>
      </CardBody>
    </Card>
  </Link>
);
