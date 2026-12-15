import { Brain, Lightbulb, Target, TriangleAlert, type LucideIcon } from "lucide-react";
import { CALLOUTS, splitSummary, type CalloutKind, type SummarySection } from "@/lib/content/summary";
import { Markdown } from "@/components/markdown";
import { cn } from "@/lib/utils";

const CALLOUT_STYLE: Record<CalloutKind, { icon: LucideIcon; className: string }> = {
  EXEMPLO: { icon: Lightbulb, className: "border-hairline bg-surface" },
  PEGADINHA: { icon: TriangleAlert, className: "border-ink bg-background" },
  DECORE: { icon: Brain, className: "border-owl bg-owl-soft" },
  ATENCAO: { icon: TriangleAlert, className: "border-ink bg-background" },
};

export function SummaryView({ md }: { md: string }) {
  const sections = splitSummary(md);
  const focus = sections[0]?.title === "O que focar" ? sections[0] : null;
  const topics = focus ? sections.slice(1) : sections;

  return (
    <div className="grid grid-cols-1 gap-6">
      {focus && (
        <section className="rounded-2xl bg-panel p-5 text-white md:p-8">
          <h2 className="mb-4 flex items-center gap-3 text-3xl font-bold">
            <Target className="size-8 shrink-0 text-owl" aria-hidden /> O que focar
          </h2>
          <Markdown className="prose-dark">{focus.bodyMd}</Markdown>
        </section>
      )}
      {topics.length > 1 && (
        <nav aria-label="Assuntos deste resumo" className="flex flex-wrap gap-2">
          {topics.map((s) => s.title && (
            <a key={s.id} href={`#${s.id}`} className="inline-flex min-h-11 min-w-0 items-center rounded-xl border-2 border-hairline px-4 py-1.5 font-bold hover:bg-surface">
              {s.title}
            </a>
          ))}
        </nav>
      )}
      {topics.map((s) => <TopicCard key={s.id} section={s} />)}
    </div>
  );
}

function TopicCard({ section: s }: { section: SummarySection }) {
  return (
    <section id={s.id} className="scroll-mt-24 rounded-2xl border-2 border-hairline p-5 md:p-8">
      {s.title && <h2 className="mb-4 text-3xl font-bold leading-tight [overflow-wrap:anywhere]">{s.title}</h2>}
      <div className={cn("grid grid-cols-1 gap-6", s.callouts.length > 0 && "xl:grid-cols-[minmax(0,1fr)_22rem] xl:gap-8")}>
        <Markdown>{s.bodyMd}</Markdown>
        {s.callouts.length > 0 && (
          <div className="grid grid-cols-1 content-start gap-4">
            {s.callouts.map((c, i) => {
              const { icon: Icon, className } = CALLOUT_STYLE[c.kind];
              return (
                <aside key={i} className={cn("rounded-2xl border-2 p-4", className)}>
                  <p className="mb-1.5 flex items-center gap-2 font-bold">
                    <Icon className="size-5 shrink-0" aria-hidden /> {CALLOUTS[c.kind]}
                  </p>
                  <Markdown className="prose-callout">{c.md}</Markdown>
                </aside>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
