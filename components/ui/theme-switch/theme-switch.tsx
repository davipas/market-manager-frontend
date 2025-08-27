"use client";

import {MoonFilledIcon, SunFilledIcon} from "@/components/icons/icons";
import {useTheme} from "next-themes";
import {useEffect, useState} from "react";

export const ThemeSwitch = () => {
  const [mounted, setMounted] = useState(false);
  const {theme, setTheme} = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;
  const onSetTheme = () => {
    if (theme === "light") {
      setTheme("dark");
    } else {
      setTheme("light");
    }
  };
  return (
    <button
      className="flex justify-center sm:justify-start items-center  hover:bg-gray-100 dark:hover:bg-gray-500 p-2 gap-3 rounded transition-all"
      onClick={onSetTheme}
    >
      {theme == "light" ? (
        <>
          <MoonFilledIcon className="text-blue-500" />
          <span className="hidden sm:block">Modo oscuro</span>
        </>
      ) : (
        <>
          <SunFilledIcon className="text-yellow-500" />
          <span className="hidden sm:block">Modo claro</span>
        </>
      )}
    </button>
  );
};
