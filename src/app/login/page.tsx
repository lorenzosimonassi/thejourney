import type { Metadata } from "next";
import { Suspense } from "react";
import { io } from "next/cache";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import { DEV_LOGIN_ENABLED } from "@/lib/auth";
import { daysUntil, EXAM_DATE, isoDay } from "@/lib/rules";
import { Button } from "@/components/ui/button";
import { GithubButton } from "./github-button";
import { devLogin } from "./actions";

export const metadata: Metadata = { title: "Entrar" };

export default function LoginPage({ searchParams }: PageProps<"/login">) {
  return (
    <main className="mx-auto grid min-h-dvh w-full max-w-screen-2xl content-start gap-6 p-4 md:grid-cols-2 md:content-center md:items-center md:p-8">
      <Suspense fallback={null}>
        <RedirectIfLoggedIn />
      </Suspense>

      <section className="flex flex-col justify-between gap-10 rounded-2xl bg-navy p-8 text-white md:min-h-[520px] md:p-10">
        <p className="text-lg font-bold">The Journey</p>
        <div className="grid gap-4">
          <h1 className="text-[28px] font-semibold leading-[1.14] tracking-[-0.28px] md:text-4xl md:tracking-[-0.4px]">
            Banestes 2027, Analista de TI.{" "}
            <Suspense fallback={null}>
              <DaysLeft />
            </Suspense>
          </h1>
          <p className="max-w-md text-base text-white/80">
            Os 14 módulos do edital, o cronograma de 10 semanas, seu caderno de erros e os simulados num lugar só, com o
            seu progresso guardado.
          </p>
        </div>
        <p className="text-sm text-white/60">Prova em 21 de fevereiro, de manhã. 80 questões, banca FCC.</p>
      </section>

      <section className="mx-auto grid w-full max-w-sm gap-6 py-8">
        <div className="grid gap-2">
          <h2 className="text-xl font-semibold tracking-[-0.1px]">Entrar</h2>
          <p className="text-sm text-muted-foreground">Use sua conta do GitHub. Só quem está na lista do grupo consegue entrar.</p>
        </div>
        <Suspense fallback={null}>
          <AccessError searchParams={searchParams} />
        </Suspense>
        <GithubButton />
        {DEV_LOGIN_ENABLED && (
          <form action={devLogin}>
            <Button type="submit" variant="outline" size="lg" className="w-full">Entrar como dev (só local)</Button>
          </form>
        )}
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
  if (days > 1) return <>Faltam {days} dias.</>;
  if (days === 1) return <>A prova é amanhã.</>;
  if (days === 0) return <>É hoje.</>;
  return null;
}

async function AccessError({ searchParams }: { searchParams: PageProps<"/login">["searchParams"] }) {
  const { erro } = await searchParams;
  if (!erro) return null;
  return (
    <p role="alert" className="rounded-[8px] border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive">
      Essa conta do GitHub não está na lista do grupo. Peça para incluírem seu usuário em ALLOWED_GITHUB_LOGINS.
    </p>
  );
}
