import { TabsList, TabsTrigger } from "@/components/ui/tabs";

/** Abas com linha embaixo, usadas no topo das páginas. Rolam na horizontal se não couberem; como a rolagem corta o que sai da lista, o sublinhado fica por dentro. */
export function LineTabsList({ children }: { children: React.ReactNode }) {
  return (
    <TabsList variant="line" className="h-auto! w-full justify-start gap-1 overflow-x-auto border-b-2 border-hairline p-0">
      {children}
    </TabsList>
  );
}

export function LineTab({ value, children }: { value: string; children: React.ReactNode }) {
  return (
    <TabsTrigger
      value={value}
      className="h-12 flex-none px-4 text-lg font-bold text-muted-foreground after:bottom-0! after:h-1! after:rounded-full after:bg-owl focus-visible:border-transparent focus-visible:bg-surface! focus-visible:ring-0 focus-visible:outline-none data-active:text-ink!"
    >
      {children}
    </TabsTrigger>
  );
}
