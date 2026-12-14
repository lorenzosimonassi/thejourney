/** Grava o plano-base de 10 semanas no banco (idempotente). Uso: npm run db:seed */
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";
import { buildPlan } from "../src/lib/plan/plan-data";
import { dayToDate } from "../src/lib/rules";

async function main() {
  const db = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }) });
  const modules = await db.module.findMany({ select: { id: true, code: true } });
  if (!modules.length) throw new Error("Nenhum módulo no banco. Rode `npm run import` antes.");
  const idByCode = new Map(modules.map((m) => [m.code, m.id]));
  const plan = buildPlan();

  for (const b of plan) {
    const data = {
      date: dayToDate(b.date),
      order: b.order,
      title: b.title,
      detail: b.detail ?? null,
      kind: b.kind,
      moduleId: b.moduleCode ? idByCode.get(b.moduleCode) ?? null : null,
    };
    await db.planBlock.upsert({ where: { id: b.id }, create: { id: b.id, ...data }, update: data });
  }
  const { count } = await db.planBlock.deleteMany({ where: { id: { notIn: plan.map((b) => b.id) } } });
  console.log(`✔ ${plan.length} blocos no plano (${count} removidos)`);
  await db.$disconnect();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
