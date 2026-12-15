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
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-white focus:px-4 focus:py-2"
      >
        Pular para o conteúdo
      </a>
      <header className="sticky top-0 z-40 border-b-2 border-hairline bg-white">
        <div className="mx-auto flex h-20 max-w-[1800px] items-center justify-between gap-4 xl:grid xl:grid-cols-[1fr_auto_1fr] px-4 md:px-8 2xl:px-12">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold leading-none tracking-tight">
            <JourneyMark />
            The Journey
          </Link>
          <DesktopNav />
          <div className="flex items-center justify-end gap-3">
            <Suspense fallback={<HeaderUserSkeleton />}>
              <HeaderUser />
            </Suspense>
          </div>
        </div>
      </header>
      <main id="conteudo" className="mx-auto w-full max-w-[1800px] flex-1 px-4 pb-32 pt-8 md:px-8 2xl:px-12 lg:pt-12 xl:pb-20">
        {children}
      </main>
      <MobileNav />
    </>
  );
}

/** Parte do cabeçalho que depende do usuário: registrar questões e conta. */
async function HeaderUser() {
  const user = await requireUser();
  const [stats, modules] = await Promise.all([getStats(user.id), getModuleOptions()]);
  const { level } = stats;
  return (
    <>
      <LogQuestionsDialog
        modules={modules}
        trigger={
          <Button variant="go">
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
      <Skeleton className="h-12 w-32 rounded-2xl sm:w-60" />
      <Skeleton className="size-12 rounded-full" />
    </>
  );
}

function JourneyMark() {
  // Trilha com marcos: o caminho até a prova.
  return (
    <svg viewBox="0 0 24 24" className="hidden size-8 sm:block" aria-hidden>
      <path d="M3 18c4 0 4-6 9-6s5-6 9-6" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <circle cx="3" cy="18" r="2" fill="#58cc02" />
      <circle cx="21" cy="6" r="2.5" fill="#58cc02" />
    </svg>
  );
}
