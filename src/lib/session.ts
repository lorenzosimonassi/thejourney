import "server-only";
import { cache } from "react";
import { io } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

export const getSession = cache(async () => {
  const h = await headers();
  await io(); // o Better Auth lê a hora atual para validar a sessão
  return auth.api.getSession({ headers: h });
});

/** Usuário logado ou redireciona para /login. Use em páginas e server actions. */
export async function requireUser() {
  const session = await getSession();
  if (!session) redirect("/login");
  return session.user;
}
