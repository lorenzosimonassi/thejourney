import type { GoalView } from "@/lib/data";
import { formatScore } from "@/lib/format";

export function progressText(g: GoalView) {
  switch (g.kind) {
    case "QUESTIONS":
      return `${g.current} de ${g.target} questões`;
    case "TOPICS":
      return `${g.current} de ${g.target} tópicos${g.module ? ` em ${g.module.code}` : ""}`;
    case "REVIEWS":
      return `${g.current} de ${g.target} revisões de erros`;
    case "MOCK_SCORE": // guardada ×100
      return `Melhor nota ${formatScore(g.current / 100)} de ${formatScore(g.target / 100)}`;
    case "MANUAL":
      return `${g.current} de ${g.target}`;
  }
}
