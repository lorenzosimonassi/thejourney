"use client";

import { useEffect } from "react";
import { toast } from "sonner";

/** Mostra um aviso quando o nível sobe (compara com o último nível visto neste navegador). */
export function LevelWatcher({ userId, level }: { userId: string; level: number }) {
  useEffect(() => {
    const key = `tj-level-${userId}`;
    const seen = Number(localStorage.getItem(key) ?? 0);
    if (seen && level > seen) toast.success(`Nível ${level}!`, { description: "Você subiu de nível. Continue assim." });
    localStorage.setItem(key, String(level));
  }, [userId, level]);
  return null;
}
