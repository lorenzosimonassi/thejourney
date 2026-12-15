import { TabsList, TabsTrigger } from "@/components/ui/tabs";

/** Abas com linha embaixo, usadas no topo das páginas. Rolam na horizontal se não couberem. */
export function LineTabsList({ children }: { children: React.ReactNode }) {
  return (
    <TabsList variant="line" className="h-auto w-full justify-start gap-1 overflow-x-auto border-b border-hairline p-0">
      {children}
    </TabsList>
  );
}

export function LineTab({ value, children }: { value: string; children: React.ReactNode }) {
  return (
    <TabsTrigger
      value={value}
      className="h-11 flex-none px-3 text-base font-semibold text-muted-foreground after:bg-primary data-active:text-primary"
    >
      {children}
    </TabsTrigger>
  );
}
