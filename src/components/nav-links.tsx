"use client";

import { Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, CalendarCheck, ClipboardList, NotebookPen, Trophy } from "lucide-react";
import { cn } from "@/lib/utils";

export const NAV = [
  { href: "/", label: "Hoje", icon: CalendarCheck },
  { href: "/modulos", label: "Módulos", icon: BookOpen },
  { href: "/questoes", label: "Questões", icon: ClipboardList },
  { href: "/simulados", label: "Simulados", icon: Trophy },
  { href: "/mundinho", label: "Mundinho", icon: NotebookPen },
] as const;

/**
 * Em rotas dinâmicas o pathname só existe na requisição. Por isso cada menu fica num Suspense,
 * e o fallback (pathname null) é o mesmo menu sem item ativo.
 */
function isActive(pathname: string | null, href: string) {
  if (pathname === null) return false;
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function DesktopNav() {
  return (
    <Suspense fallback={<DesktopNavLinks pathname={null} />}>
      <DesktopNavCurrent />
    </Suspense>
  );
}

function DesktopNavCurrent() {
  return <DesktopNavLinks pathname={usePathname()} />;
}

function DesktopNavLinks({ pathname }: { pathname: string | null }) {
  return (
    <nav aria-label="Principal" className="hidden md:flex items-center gap-1">
      {NAV.map(({ href, label }) => {
        const active = isActive(pathname, href);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "relative flex h-16 items-center px-3 text-base font-semibold transition-colors hover:text-primary",
              active ? "text-primary after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:bg-primary" : "text-ink",
            )}
          >
            {label}
          </Link>
        );
      })}
    </nav>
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
      className="fixed inset-x-0 bottom-0 z-40 border-t border-hairline bg-white pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <ul className="grid grid-cols-5">
        {NAV.map(({ href, label, icon: Icon }) => {
          const active = isActive(pathname, href);
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex h-16 flex-col items-center justify-center gap-1 text-xs font-semibold",
                  active ? "text-primary" : "text-muted-foreground",
                )}
              >
                <Icon className="size-5" aria-hidden />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
