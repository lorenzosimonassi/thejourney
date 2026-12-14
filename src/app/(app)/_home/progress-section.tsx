import Link from "next/link";
import { ModuleTag } from "@/components/module-tag";
import { ProgressBar } from "@/components/progress-bar";
import type { Stats } from "@/lib/data";

type Mod = Stats["modules"][number];

function ModuleRow({ m }: { m: Mod }) {
  const pct = m.total ? Math.round((m.done / m.total) * 100) : 0;
  return (
    <li>
      <Link
        href={`/modulos/${m.slug}`}
        className="grid grid-cols-[auto_1fr_auto] items-center gap-x-3 gap-y-1.5 rounded-[8px] px-2 py-2.5 -mx-2 hover:bg-primary-xsoft"
      >
        <ModuleTag code={m.code} />
        <span className="truncate text-[15px]">{m.name}</span>
        <span className="text-sm tabular-nums text-muted-foreground">{m.done}/{m.total}</span>
        <ProgressBar value={pct / 100} label={`${m.name}: ${pct}%`} className="col-span-3 h-1.5" />
      </Link>
    </li>
  );
}

export function ProgressSection({ stats }: { stats: Stats }) {
  const esp = stats.modules.filter((m) => m.block === "ESPECIFICOS");
  const ger = stats.modules.filter((m) => m.block === "GERAIS");
  const pct = Math.round(stats.progress * 100);

  return (
    <section aria-labelledby="progress-title" className="grid gap-6">
      <div className="grid gap-3 md:max-w-xl">
        <div className="flex items-baseline justify-between gap-4">
          <h2 id="progress-title" className="text-xl font-semibold tracking-[-0.1px]">Progresso no edital</h2>
          <p className="text-sm tabular-nums text-muted-foreground">
            {stats.topicsDone} de {stats.topicsTotal} tópicos
          </p>
        </div>
        <ProgressBar value={stats.progress} label={`Progresso geral: ${pct}%`} />
        <p className="text-sm text-muted-foreground">
          {pct}% do edital, contando Conhecimentos Específicos em dobro, como na nota da prova.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2 md:gap-12">
        <div>
          <h3 className="text-base font-semibold">Conhecimentos Específicos <span className="font-normal text-muted-foreground">peso 2</span></h3>
          <ul className="mt-2">{esp.map((m) => <ModuleRow key={m.id} m={m} />)}</ul>
        </div>
        <div>
          <h3 className="text-base font-semibold">Conhecimentos Gerais <span className="font-normal text-muted-foreground">peso 1</span></h3>
          <ul className="mt-2">{ger.map((m) => <ModuleRow key={m.id} m={m} />)}</ul>
        </div>
      </div>
    </section>
  );
}
