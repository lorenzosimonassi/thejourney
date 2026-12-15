"use client";

import { Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, ClipboardList, House, Trophy } from "lucide-react";
import GooeyNav from "@/components/GooeyNav";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export const NAV = [
  { href: "/", label: "Mundinho", icon: House },
  { href: "/modulos", label: "Módulos", icon: BookOpen },
  { href: "/questoes", label: "Questões", icon: ClipboardList },
  { href: "/simulados", label: "Simulados", icon: Trophy },
] as const;

/**
 * Em rotas dinâmicas o pathname só existe na requisição. Por isso cada menu fica num Suspense.
 * No celular, o fallback (pathname null) é o mesmo menu sem item ativo.
 */
function isActive(pathname: string | null, href: string) {
  if (pathname === null) return false;
  // As páginas dos cards (/mundinho/...) fazem parte do Mundinho.
  return href === "/" ? pathname === "/" || pathname.startsWith("/mundinho") : pathname.startsWith(href);
}

const GOOEY_ITEMS = NAV.map(({ href, label }) => ({ href, label }));

// Preto e branco, com as gotas da animação em verde.
const GOOEY_STYLE = {
  "--gn-font": "1.125rem",
  "--gn-frame": "var(--tj-surface)",
  "--gn-frame-edge": "var(--tj-hairline)",
  "--gn-frame-highlight": "transparent",
  "--gn-frame-shadow": "none",
  "--gn-ink": "var(--tj-ink)",
  "--gn-muted": "var(--tj-muted)",
} as React.CSSProperties;

export function DesktopNav() {
  return (
    <div className="hidden xl:block">
      <Suspense fallback={<Skeleton className="h-[58px] w-[520px] rounded-full" />}>
        <DesktopNavCurrent />
      </Suspense>
    </div>
  );
}

function DesktopNavCurrent() {
  const pathname = usePathname();
  return (
    <GooeyNav
      aria-label="Principal"
      items={GOOEY_ITEMS}
      activeIndex={NAV.findIndex(({ href }) => isActive(pathname, href))}
      theme="light"
      size="lg"
      color="#111111"
      colors={["#58cc02", "#58a700", "#111111"]}
      spread={36}
      style={GOOEY_STYLE}
    />
  );
}

export function MobileNav() {
  return (
    <Suspense fallback={<MobileNavLinks pathname={null} />}>
      <MobileNavCurrent />
    </Suspense>
  );
}

function MobileNavCurrent() {
  return <MobileNavLinks pathname={usePathname()} />;
}

function MobileNavLinks({ pathname }: { pathname: string | null }) {
  return (
    <nav
      aria-label="Principal"
      className="fixed inset-x-0 bottom-0 z-40 border-t-2 border-hairline bg-white pb-[env(safe-area-inset-bottom)] xl:hidden"
    >
      <ul className="grid grid-cols-4">
        {NAV.map(({ href, label, icon: Icon }) => {
          const active = isActive(pathname, href);
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex h-20 flex-col items-center justify-center gap-1 text-xs font-bold",
                  active ? "text-ink" : "text-muted-foreground",
                )}
              >
                <span className={cn("grid h-9 w-14 place-items-center rounded-full", active && "bg-owl")}>
                  <Icon className="size-6" aria-hidden />
                </span>
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
