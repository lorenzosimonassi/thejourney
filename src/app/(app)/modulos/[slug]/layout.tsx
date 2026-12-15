import { getModuleNav } from "@/lib/data";
import { ModuleSwitcher } from "../_components/module-switcher";

export default async function ModuleLayout({ children }: LayoutProps<"/modulos/[slug]">) {
  const modules = await getModuleNav();
  return (
    <div className="grid gap-6 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-12">
      <ModuleSwitcher modules={modules} />
      <div className="min-w-0">{children}</div>
    </div>
  );
}
