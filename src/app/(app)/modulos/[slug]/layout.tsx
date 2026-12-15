import { Suspense } from "react";
import { getLessonNav, getModuleNav } from "@/lib/data";
import { requireUser } from "@/lib/session";
import { Skeleton } from "@/components/ui/skeleton";
import { LessonMenu } from "../_components/lesson-menu";
import { ModuleSwitcher } from "../_components/module-switcher";

export default function ModuleLayout({ children, params }: LayoutProps<"/modulos/[slug]">) {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-10">
      <Suspense fallback={<Skeleton className="h-12 w-44 lg:h-[528px] lg:w-full" />}>
        <SideMenu params={params} />
      </Suspense>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

/** Com aulas prontas, mostra os conteúdos do módulo. Sem aulas, a troca de módulo. */
async function SideMenu({ params }: { params: LayoutProps<"/modulos/[slug]">["params"] }) {
  const [{ slug }, user] = await Promise.all([params, requireUser()]);
  const nav = await getLessonNav(slug, user.id);
  if (nav?.lessons.length) return <LessonMenu moduleSlug={slug} code={nav.code} lessons={nav.lessons} />;
  return <ModuleSwitcher modules={await getModuleNav()} />;
}
