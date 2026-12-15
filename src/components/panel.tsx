import Link from "next/link";
import { ChevronRight, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

/** Card do app: borda grossa, canto de 16px, sem sombra. */
export function Panel({ className, ...props }: React.ComponentProps<"section">) {
  return <section className={cn("min-w-0 rounded-2xl border-2 border-hairline bg-white p-5 md:p-6", className)} {...props} />;
}

/** Topo do card: ícone, título grande e, se houver, o caminho para a página completa. */
export function PanelHeader({ icon: Icon, title, href, linkLabel = "Abrir" }: { icon: LucideIcon; title: string; href?: string; linkLabel?: string }) {
  return (
    <div className="mb-4 flex items-center gap-2.5">
      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-ink text-white">
        <Icon className="size-6" aria-hidden />
      </span>
      <h2 className="min-w-0 flex-1 text-2xl font-bold leading-tight">{title}</h2>
      {href && (
        <Link
          href={href}
          aria-label={`${linkLabel}: ${title}`}
          className="-mr-2 flex h-12 shrink-0 items-center rounded-xl pl-2 text-sm font-bold hover:bg-surface"
        >
          {linkLabel} <ChevronRight className="size-5" aria-hidden />
        </Link>
      )}
    </div>
  );
}
