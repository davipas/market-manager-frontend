"use client";

import {SidebarLink} from "./SidebarLink";
import {Avatar, AvatarIcon} from "@heroui/react";
import {siteConfig} from "@/config";
import {LogOut} from "lucide-react";
import {ThemeSwitch} from "../theme-switch/theme-switch";
import {usePathname} from "next/navigation";

export const Sidebar = () => {
  const pathname = usePathname();
  return (
    <nav className="fixed  p-0 sm:p-5 left-0 top-0 w-[60px]  sm:w-[240px] h-screen shadow-2xl">
      <div className="flex flex-col items-center w-full justify-start py-5 gap-5 text-2xl sm:text-base h-full ">
        <h2 className="text-lg font-bold p-2 text-center hidden sm:block">
          Market<span className="text-primary ">Manager</span>
        </h2>
        <h2 className="text-lg font-bold p-2 text-center block sm:hidden ">
          A<span className="text-primary ">S</span>
        </h2>
        <div className="flex flex-col items-center w-full font-medium">
          <Avatar
            className="w-7 h-7 sm:w-16 sm:h-16"
            classNames={{
              base: "bg-gradient-to-br from-[#FFB457] to-[#FF705B]",
              icon: "text-black/80",
            }}
            icon={<AvatarIcon />}
          />

          <div className="hidden sm:block ">
            <span className="inline-block min-w-[100px] truncate w-full text-center">
              {/* {session?.user?.name} */}
              David Conde
            </span>

            <span className="inline-block min-w-[100px] truncate w-full text-center">
              david@gmail.com
              {/* {session?.user?.email} */}
            </span>
          </div>
        </div>
        <div className="flex flex-col w-full items-center flex-grow mt-3 ">
          {siteConfig.navItems.map((item, index) => {
            const Icon = item.icon;
            const isSelected = pathname === item.href;
            return (
              <SidebarLink
                key={index}
                href={item.href}
                label={item.label}
                isSelected={isSelected}
              >
                <Icon size={26} />
              </SidebarLink>
            );
          })}
        </div>
        <div className="w-full flex flex-col gap-3 mb-10 sm:mb-5">
          {/* <ThemeSwitche /> */}
          <button
            className="flex w-full justify-center sm:justify-start items-center  hover:bg-gray-100 dark:hover:bg-gray-500 p-2 gap-3 rounded transition-all"
            // onClick={async () => await onLogout()}
          >
            <LogOut size={24} color="red" />
            <span className="hidden sm:block">Cerrar sesión</span>
          </button>
          <ThemeSwitch></ThemeSwitch>
        </div>
      </div>
    </nav>
  );
};
