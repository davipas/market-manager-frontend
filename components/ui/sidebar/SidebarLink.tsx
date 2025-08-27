import Link from "next/link";
import clsx from "clsx";

interface Props {
  href: string;
  children: React.ReactNode;
  label: string;
  isSelected?: boolean;
}

export const SidebarLink = ({
  href,
  children,
  label,
  isSelected = false,
}: Props) => {
  return (
    <Link
      href={href}
      className={clsx(
        "font-semibold flex w-full justify-center sm:justify-start items-center",
        "mt-1 p-2 rounded-md transition-all duration-300 ease-in-out gap-5",
        isSelected
          ? [
              "bg-primary text-primary-foreground",
              "dark:bg-sidebar-primary dark:text-sidebar-primary-foreground",
            ]
          : [
              "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
              "dark:hover:bg-sidebar-accent",
            ],
      )}
    >
      {children}
      <span className="hidden sm:block">{label}</span>
    </Link>
  );
};
