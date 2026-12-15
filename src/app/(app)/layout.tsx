import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { requireUser } from "@/lib/session";
import { ThemeToggle } from "@/components/theme-toggle";
import { UserMenu } from "@/components/user-menu";
import { Skeleton } from "@/components/ui/skeleton";
import logo from "../../../public/logo.png";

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
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-4 md:px-8">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold leading-none tracking-tight">
            <Image src={logo} alt="" loading="eager" className="size-10" sizes="40px" />
            The Journey
          </Link>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Suspense fallback={<Skeleton className="size-10 rounded-full" />}>
              <HeaderUser />
            </Suspense>
          </div>
        </div>
      </header>
      <main id="conteudo" className="mx-auto w-full max-w-[1200px] flex-1 px-4 pb-16 pt-6 md:px-8">
        {children}
      </main>
    </>
  );
}

async function HeaderUser() {
  const user = await requireUser();
  return <UserMenu name={user.name} image={user.image} />;
}
