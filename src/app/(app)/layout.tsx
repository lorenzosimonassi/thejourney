import { Suspense } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { requireUser } from "@/lib/session";
import { getModuleOptions, getStats } from "@/lib/data";
import { DesktopNav, MobileNav } from "@/components/nav-links";
import { LevelWatcher } from "@/components/level-watcher";
import { LogQuestionsDialog } from "@/components/log-questions-dialog";
import { UserMenu } from "@/components/user-menu";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

export default function AppLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[8px] focus:bg-white focus:px-4 focus:py-2"
      >
        Pular para o conteúdo
      </a>
      <header className="sticky top-0 z-40 border-b border-hairline bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
        <div className="mx-auto flex h-16 max-w-screen-2xl items-center gap-4 px-4 md:px-8 xl:px-12">
          <Link href="/" className="flex items-center gap-2 text-lg font-bold tracking-[-0.2px] text-navy">
            <JourneyMark />
            The Journey
          </Link>
          <DesktopNav />
          <div className="ml-auto flex items-center gap-3">
            <Suspense fallback={<HeaderUserSkeleton />}>
              <HeaderUser />
            </Suspense>
          </div>
        </div>
      </header>
      <main id="conteudo" className="mx-auto w-full max-w-screen-2xl flex-1 px-4 pb-28 pt-6 md:px-8 xl:px-12 md:pb-16 md:pt-10">
        {children}
      </main>
      <MobileNav />
    </>
  );
}

/** Parte do cabeçalho que depende do usuário: nível, registrar questões e conta. */
async function HeaderUser() {
  const user = await requireUser();
  const [stats, modules] = await Promise.all([getStats(user.id), getModuleOptions()]);
  const { level } = stats;
  return (
    <>
      <span
        className="hidden items-center gap-2 rounded-full border border-hairline px-3 py-1 text-sm sm:flex"
        title={`Faltam ${level.toNext} XP para o nível ${level.level + 1}`}
      >
        <span className="font-semibold text-navy">Nível {level.level}</span>
        <span className="tabular-nums text-muted-foreground">{level.xp} XP</span>
      </span>
      <LogQuestionsDialog
        modules={modules}
        trigger={
          <Button>
            <Plus />
            <span className="hidden sm:inline">Registrar questões</span>
            <span className="sm:hidden">Questões</span>
          </Button>
        }
      />
      <UserMenu name={user.name} image={user.image} />
      <LevelWatcher userId={user.id} level={level.level} />
    </>
  );
}

function HeaderUserSkeleton() {
  return (
    <>
      <Skeleton className="hidden h-8 w-32 rounded-full sm:block" />
      <Skeleton className="h-9 w-24 rounded-[8px] sm:w-44" />
      <Skeleton className="size-9 rounded-full" />
    </>
  );
}

function JourneyMark() {
  // Trilha com marcos: o caminho até a prova.
  return (
    <svg viewBox="0 0 24 24" className="size-6" aria-hidden>
      <path d="M3 18c4 0 4-6 9-6s5-6 9-6" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" />
      <circle cx="3" cy="18" r="2" fill="#0056d2" />
      <circle cx="21" cy="6" r="2.5" fill="#0056d2" />
    </svg>
  );
}
