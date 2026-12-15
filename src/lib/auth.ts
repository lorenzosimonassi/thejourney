import { betterAuth } from "better-auth";
import { APIError } from "better-auth/api";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { nextCookies } from "better-auth/next-js";
import { db } from "@/lib/db";

export const DEV_LOGIN_ENABLED = process.env.NODE_ENV !== "production" && process.env.DEV_LOGIN === "1";
export const DEV_EMAIL = "dev@thejourney.local";

/** Logins do GitHub com acesso (variável ALLOWED_GITHUB_LOGINS, separada por vírgula). */
export function isAllowedLogin(login: string | null | undefined): boolean {
  if (!login) return false;
  const allowed = (process.env.ALLOWED_GITHUB_LOGINS ?? "")
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
  return allowed.includes(login.toLowerCase());
}

export const auth = betterAuth({
  database: prismaAdapter(db, { provider: "postgresql" }),
  emailAndPassword: { enabled: DEV_LOGIN_ENABLED },
  socialProviders: {
    github: {
      clientId: process.env.GITHUB_CLIENT_ID ?? "",
      clientSecret: process.env.GITHUB_CLIENT_SECRET ?? "",
      mapProfileToUser: (profile) => ({ githubLogin: profile.login }),
    },
  },
  user: {
    additionalFields: {
      // Precisa aceitar entrada: com input: false o Better Auth descarta o valor vindo do GitHub.
      // A alteração pelo próprio usuário é barrada no hook user.update abaixo.
      githubLogin: { type: "string", required: false },
    },
  },
  databaseHooks: {
    user: {
      create: {
        // Só o grupo cria conta.
        before: async (user) => {
          if (DEV_LOGIN_ENABLED && user.email === DEV_EMAIL) return;
          if (!isAllowedLogin(user.githubLogin as string | undefined)) return false;
        },
      },
      update: {
        // Ninguém troca o próprio login para se passar por alguém da lista.
        before: async (user) => {
          if ("githubLogin" in user) throw new APIError("FORBIDDEN", { message: "githubLogin não pode ser alterado" });
        },
      },
    },
    session: {
      create: {
        // Revalida a cada login: tirar alguém da lista corta o acesso no próximo login.
        before: async (session) => {
          const u = await db.user.findUnique({ where: { id: session.userId }, select: { email: true, githubLogin: true } });
          if (!u) return false;
          if (DEV_LOGIN_ENABLED && u.email === DEV_EMAIL) return;
          if (!isAllowedLogin(u.githubLogin)) return false;
        },
      },
    },
  },
  plugins: [nextCookies()],
});

export type Session = typeof auth.$Infer.Session;
