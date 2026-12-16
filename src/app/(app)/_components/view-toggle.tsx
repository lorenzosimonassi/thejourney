"use client";

import { LayoutGrid, List } from "lucide-react";

/** Alterna módulos em cards ou em lista. Como no tema, quem troca o visual é o CSS (variante as-list). */
export function ViewToggle() {
  function toggle() {
    const root = document.documentElement;
    const list = root.dataset.view !== "list";
    if (list) root.dataset.view = "list";
    else delete root.dataset.view;
    try {
      localStorage.setItem("view", list ? "list" : "cards");
    } catch {
      // Sem armazenamento (navegação privada): vale só até recarregar.
    }
  }
  return (
    <button
      type="button"
      onClick={toggle}
      className="inline-flex h-10 items-center gap-2 rounded-full border-2 border-hairline px-4 text-sm font-bold transition-colors hover:bg-surface"
    >
      <span className="inline-flex items-center gap-2 as-list:hidden">
        <List className="size-5" aria-hidden /> Ver em lista
      </span>
      <span className="hidden items-center gap-2 as-list:inline-flex">
        <LayoutGrid className="size-5" aria-hidden /> Ver em cards
      </span>
    </button>
  );
}
