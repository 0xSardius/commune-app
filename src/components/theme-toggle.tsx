"use client";

import { useState, useEffect } from "react";
import { Sun, Moon } from "lucide-react";

export function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "dark") {
      setDark(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  function toggle() {
    const next = !dark;
    setDark(next);
    if (next) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }

  return (
    <button
      onClick={toggle}
      className="relative flex items-center w-[52px] h-[26px] rounded-full bg-muted border border-border cursor-pointer transition-colors"
      aria-label="Toggle dark mode"
    >
      <Sun className="absolute left-1.5 size-3.5 text-muted-foreground" />
      <Moon className="absolute right-1.5 size-3.5 text-muted-foreground" />
      <div
        className={`absolute top-[3px] size-[18px] rounded-full bg-primary transition-all duration-200 ${
          dark ? "left-[29px]" : "left-[3px]"
        }`}
      />
    </button>
  );
}
