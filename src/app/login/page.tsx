import type { Metadata } from "next";
import { Suspense } from "react";
import { io } from "next/cache";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import { DEV_LOGIN_ENABLED } from "@/lib/auth";
import { daysUntil, EXAM_DATE, isoDay } from "@/lib/rules";
import { Button } from "@/components/ui/button";
import { GridBackground } from "@/components/ui/grid-background";
import { GithubButton } from "./github-button";
import { devLogin } from "./actions";

export const metadata: Metadata = { title: "Entrar" };

export default function LoginPage({ searchParams }: PageProps<"/login">) {
  return (
    <main className="relative isolate grid min-h-dvh w-full grid-cols-1 content-center justify-items-center gap-10 overflow-hidden p-6 text-center">
      <GridBackground />
      <Suspense fallback={null}>
        <RedirectIfLoggedIn />
      </Suspense>

      <div className="grid gap-4">
        <h1 className="text-[clamp(3rem,13.5vw,7rem)] font-bold leading-none tracking-tight">The Journey</h1>
        <p className="text-2xl font-bold leading-tight sm:text-3xl">Nossa jornada de estudos começa aqui.</p>
        <p className="min-h-8 text-lg text-muted-foreground">
          <Suspense fallback={null}>
            <DaysLeft />
          </Suspense>
        </p>
      </div>

      <section aria-label="Entrar" className="mx-auto grid w-full max-w-sm grid-cols-1 gap-5">
        <Suspense fallback={null}>
          <AccessError searchParams={searchParams} />
        </Suspense>
        <GithubButton />
        {DEV_LOGIN_ENABLED && (
          <form action={devLogin}>
            <Button type="submit" variant="outline" size="lg" className="w-full">Entrar como dev</Button>
          </form>
        )}
        <p className="text-sm text-muted-foreground">Só quem está na lista do grupo consegue entrar.</p>
      </section>
    </main>
  );
}

async function RedirectIfLoggedIn() {
  if (await getSession()) redirect("/");
  return null;
}

async function DaysLeft() {
  await io();
  const days = daysUntil(EXAM_DATE, isoDay());
  if (days > 1) return <>Faltam <strong className="font-bold text-ink">{days} dias</strong> para a prova.</>;
  if (days === 1) return <>A prova é amanhã.</>;
  if (days === 0) return <>A prova é hoje.</>;
  return null;
}

async function AccessError({ searchParams }: { searchParams: PageProps<"/login">["searchParams"] }) {
  const { erro } = await searchParams;
  if (!erro) return null;
  return (
    <p role="alert" className="rounded-2xl border-2 border-ink p-4 text-left font-bold">
      Essa conta do GitHub não está na lista do grupo. Peça para incluírem seu usuário em ALLOWED_GITHUB_LOGINS.
    </p>
  );
}
