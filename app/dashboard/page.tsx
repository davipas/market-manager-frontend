import {CardLink, StatCard, Title} from "@/components";
import {Card} from "@heroui/react";
import {CircleDollarSign, PackageOpen} from "lucide-react";

export default async function Home() {
  return (
    <div className="w-full flex flex-col gap-2 sm:gap-5">
      <Title title="Dashboard" />
      <div className="flex flex-col sm:flex-row flex-wrap gap-2 sm:gap-5">
        <StatCard
          title="Ventas de hoy"
          value={100}
          icon={<CircleDollarSign />}
          // colorClass="bg-green-500"
          href="/dashboard/sales"
        />
        <StatCard
          title="Productos"
          value={100}
          icon={<CircleDollarSign />}
          // colorClass="bg-green-500"
          href="/dashboard/sales"
        />
        <StatCard
          title="Productos vendidos"
          value={100}
          icon={<CircleDollarSign />}
          // colorClass="bg-green-500"
          href="/dashboard/sales"
        />
      </div>
      <div className="w-fit flex flex-col gap-2 sm:gap-5 border-border border-solid border-2 rounded p-5 dark:border-border-dark">
        <h3 className="text-lg font-bold">Acciones rapidas</h3>
        <div className="flex flex-row gap-2 sm:gap-5">
          <CardLink
            href="/dashboard/sales"
            title="Crear producto"
            description="Crear un nuevo producto"
            icon={<PackageOpen />}
            className="text-black dark:text-white"
          />
        </div>
      </div>
    </div>
  );
}
