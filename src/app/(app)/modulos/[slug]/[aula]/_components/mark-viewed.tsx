"use client";

import { useEffect } from "react";
import { markViewed } from "@/app/actions";

/** Registra a visita quando a aula aparece na tela. No servidor não serve: o Next pode preparar a página antes do clique. */
export function MarkViewed({ topicId }: { topicId: string }) {
  useEffect(() => {
    // Sem conexão, a aula continua legível; só a marca de "visto" fica para a próxima vez.
    markViewed(topicId).catch(() => {});
  }, [topicId]);
  return null;
}
