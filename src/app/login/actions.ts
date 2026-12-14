"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth, DEV_EMAIL, DEV_LOGIN_ENABLED } from "@/lib/auth";

const DEV_PASSWORD = "dev-local-only-123";

/** Login local para desenvolvimento (DEV_LOGIN=1, nunca em produção). */
export async function devLogin() {
  if (!DEV_LOGIN_ENABLED) throw new Error("Login de desenvolvimento desativado");
  const h = await headers();
  try {
    await auth.api.signInEmail({ body: { email: DEV_EMAIL, password: DEV_PASSWORD }, headers: h });
  } catch {
    await auth.api.signUpEmail({ body: { email: DEV_EMAIL, password: DEV_PASSWORD, name: "Estudante Dev" }, headers: h });
  }
  redirect("/");
}
