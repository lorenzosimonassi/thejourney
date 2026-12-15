"use client";

import { Suspense, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ListTree } from "lucide-react";
import BranchedMenu from "@/components/BranchedMenu";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";

export interface NavModule {
  slug: string;
  code: string;
  block: "ESPECIFICOS" | "GERAIS";
}

// Nomes curtos: o menu não quebra linha.
const SHORT: Record<string, string> = {
  E01: "Programação",
  E02: "Web, Mobile e APIs",
  E03: "Banco de Dados e BI",
  E04: "Engenharia de Software",
  E05: "Arquitetura",
  E06: "DevOps e Nuvem",
  E07: "Segurança e LGPD",
  E08: "Governança de TI",
  E09: "SO e Redes",
  E10: "Inglês Técnico",
  G1: "Português",
  G2: "RLM e Mat. Financeira",
  G3: "Mercado Financeiro",
  G4: "Ética e Compliance",
};

function Menu({ modules, onPicked }: { modules: NavModule[]; onPicked?: () => void }) {
  const router = useRouter();
  const pathname = usePathname();
  const current = pathname.split("/")[2] ?? "";
  const toItem = (m: NavModule) => ({ value: m.slug, label: `${m.code}  ${SHORT[m.code] ?? m.code}` });
  const items = [
    { label: "Conhecimentos Específicos", children: modules.filter((m) => m.block === "ESPECIFICOS").map(toItem) },
    { label: "Conhecimentos Gerais", children: modules.filter((m) => m.block === "GERAIS").map(toItem) },
  ];
  const currentBlock = modules.find((m) => m.slug === current)?.block;

  return (
    <BranchedMenu
      items={items}
      defaultOpen={currentBlock === "GERAIS" ? [1] : [0]}
      defaultActive={current}
      onSelect={(slug) => {
        onPicked?.();
        if (slug !== current) router.push(`/modulos/${slug}`);
      }}
      color="#111111"
      accentColor="#111111"
      lineColor="#e5e5e5"
      width={280}
      fontSize={17}
      rowHeight={44}
      className="[&_button:focus-visible]:rounded-[4px] [&_button:focus-visible]:outline-2 [&_button:focus-visible]:outline-offset-2 [&_button:focus-visible]:outline-primary"
    />
  );
}

/** Menu de módulos: fixo ao lado no computador, em painel lateral no celular. */
export function ModuleSwitcher({ modules }: { modules: NavModule[] }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <aside aria-label="Trocar de módulo" className="hidden lg:block">
        <div className="sticky top-28">
          {/* O módulo atual vem da URL, que só existe na requisição. */}
          <Suspense fallback={<Skeleton className="h-[528px] w-full" />}>
            <Menu modules={modules} />
          </Suspense>
        </div>
      </aside>
      <div className="lg:hidden">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="outline">
              <ListTree /> Trocar módulo
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-[330px] overflow-y-auto">
            <SheetHeader>
              <SheetTitle>Módulos</SheetTitle>
              <SheetDescription>Escolha a matéria para estudar.</SheetDescription>
            </SheetHeader>
            <div className="px-4 pb-6">
              <Menu modules={modules} onPicked={() => setOpen(false)} />
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}
