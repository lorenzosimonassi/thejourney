"use client";

import { Moon, Sun } from "lucide-react";

/** Alterna claro e escuro. Os ícones trocam por CSS, então não há estado para hidratar. */
export function ThemeToggle() {
  function toggle() {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      // Sem armazenamento (navegação privada): vale só até recarregar.
    }
  }
  return (
    <button
      type="button"
      onClick={toggle}
      className="grid size-12 place-items-center rounded-full border-2 border-hairline transition-colors hover:bg-surface"
    >
      <Moon className="size-6 dark:hidden" aria-hidden />
      <Sun className="hidden size-6 dark:block" aria-hidden />
      <span className="sr-only dark:hidden">Usar modo escuro</span>
      <span className="sr-only hidden dark:inline">Usar modo claro</span>
    </button>
  );
}
