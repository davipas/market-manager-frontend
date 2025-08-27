import {
  Folder,
  House,
  ShoppingBasket,
  ShoppingCart,
  Truck,
  User,
} from "lucide-react";

export type SiteConfig = typeof siteConfig;

// const iconSize = 26;

export const siteConfig = {
  name: "Market Manager",
  description:
    "Market Manager is a web application that allows users to manage their stocks and track their performance.",

  navItems: [
    {
      label: "Inicio",
      href: "/dashboard",
      icon: House,
    },
    {
      label: "Productos",
      href: "/dashboard/products",
      icon: ShoppingBasket,
    },
    {
      label: "Ventas",
      href: "/dashboard/sales",
      icon: ShoppingCart,
    },
    {
      label: "Categorías",
      href: "/dashboard/categories",
      icon: Folder,
    },
    {
      label: "Proveedores",
      href: "/dashboard/suppliers",
      icon: Truck,
    },

    {
      label: "Perfil",
      href: "/dashboard/profile",
      icon: User,
    },
  ],
};
