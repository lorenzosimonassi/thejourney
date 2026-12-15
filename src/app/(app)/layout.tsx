import { Suspense } from "react";
import Link from "next/link";
import { requireUser } from "@/lib/session";
import { ThemeToggle } from "@/components/theme-toggle";
import { UserMenu } from "@/components/user-menu";
import { Skeleton } from "@/components/ui/skeleton";

export default function AppLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-background focus:px-4 focus:py-2"
      >
        Pular para o conteúdo
      </a>
      <header className="sticky top-0 z-40 border-b-2 border-hairline bg-background">
        <div className="mx-auto flex h-20 max-w-[1800px] items-center justify-between gap-4 px-4 md:px-8 2xl:px-12">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold leading-none tracking-tight">
            <JourneyMark />
            The Journey
          </Link>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Suspense fallback={<Skeleton className="size-12 rounded-full" />}>
              <HeaderUser />
            </Suspense>
          </div>
        </div>
      </header>
      <main id="conteudo" className="mx-auto w-full max-w-[1800px] flex-1 px-4 pb-20 pt-6 md:px-8 lg:pt-8 2xl:px-12">
        {children}
      </main>
    </>
  );
}

async function HeaderUser() {
  const user = await requireUser();
  return <UserMenu name={user.name} image={user.image} />;
}

function JourneyMark() {
  // Trilha com marcos: o caminho até a prova.
  return (
    <svg viewBox="0 0 24 24" className="size-8" aria-hidden>
      <path d="M3 18c4 0 4-6 9-6s5-6 9-6" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <circle cx="3" cy="18" r="2" fill="#58cc02" />
      <circle cx="21" cy="6" r="2.5" fill="#58cc02" />
    </svg>
  );
}
