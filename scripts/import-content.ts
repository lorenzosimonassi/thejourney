/**
 * Importa o conteúdo do repositório de estudos (submódulo em ./content) para o banco.
 * Uso: npm run import            (usa DATABASE_URL do .env)
 *      npm run import -- ../outro (caminho alternativo do repositório)
 *      npm run import -- --so-aulas (só ./resumos e ./aulas, sem o submódulo; roda no deploy da Vercel)
 * Os resumos vêm de ./resumos/<código>.md (ex.: E01.md); sem esse arquivo, usa o do repositório de estudos.
 * As aulas vêm de ./aulas/<código>/NN-slug.md, ligadas ao tópico pela chave do cabeçalho.
 * Faz upsert por chave estável; tópicos que sumiram são arquivados, nunca apagados.
 */
import "dotenv/config";
import { readdirSync, readFileSync, existsSync } from "node:fs";
import path from "node:path";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";
import { parseLesson } from "../src/lib/content/lesson";
import { parseModule, type BlockKind, type ParsedModule } from "../src/lib/content/parse";

const onlyLessons = process.argv.includes("--so-aulas");
const root = path.resolve(process.argv.slice(2).find((a) => !a.startsWith("--")) ?? "content");
const BLOCKS: { dir: string; block: BlockKind }[] = [
  { dir: "01_Conhecimentos_Especificos_Peso2", block: "ESPECIFICOS" },
  { dir: "02_Conhecimentos_Gerais_Peso1", block: "GERAIS" },
];

function readModules(): ParsedModule[] {
  const out: ParsedModule[] = [];
  let order = 0;
  for (const { dir, block } of BLOCKS) {
    const base = path.join(root, dir);
    if (!existsSync(base)) throw new Error(`Pasta não encontrada: ${base}. Rode "git submodule update --init".`);
    for (const folder of readdirSync(base).filter((f) => /^\d\d_/.test(f)).sort()) {
      const guide = readFileSync(path.join(base, folder, "GUIA_DE_ESTUDOS.md"), "utf8");
      const summaryPath = path.join(base, folder, "RESUMOS_E_ANOTACOES.md");
      const summary = existsSync(summaryPath) ? readFileSync(summaryPath, "utf8") : "";
      const parsed = parseModule({ block, folder, order: order++, guide, summary });
      const ownSummary = path.resolve("resumos", `${parsed.code}.md`);
      if (existsSync(ownSummary)) parsed.summaryMd = readFileSync(ownSummary, "utf8").replace(/\r\n/g, "\n");
      out.push(parsed);
    }
  }
  return out;
}

/** Grava as aulas de ./aulas/<código> e remove as que saíram da pasta. Devolve quantas são. */
async function importLessons(db: PrismaClient, mod: { id: string; code: string }, idByKey: Map<string, string>) {
  const lessonDir = path.resolve("aulas", mod.code);
  const lessons = existsSync(lessonDir)
    ? readdirSync(lessonDir).filter((f) => f.endsWith(".md")).sort().map((f) => parseLesson(f, readFileSync(path.join(lessonDir, f), "utf8")))
    : [];
  const lessonTopicIds: string[] = [];
  for (const { topicKey, ...lesson } of lessons) {
    const topicId = idByKey.get(topicKey);
    if (!topicId) throw new Error(`${mod.code}: a aula "${lesson.slug}" aponta para um tópico que não existe (${topicKey})`);
    lessonTopicIds.push(topicId);
    await db.lesson.upsert({ where: { topicId }, create: { topicId, ...lesson }, update: lesson });
  }
  await db.lesson.deleteMany({ where: { topic: { moduleId: mod.id }, topicId: { notIn: lessonTopicIds } } });
  return lessons.length;
}

/** Atualiza só resumos e aulas, usando os módulos e tópicos que já estão no banco. */
async function syncLessons(db: PrismaClient) {
  const modules = await db.module.findMany({
    orderBy: { order: "asc" },
    select: { id: true, code: true, topics: { where: { archived: false }, select: { id: true, key: true } } },
  });
  if (!modules.length) throw new Error("Banco sem módulos. Rode o import completo (npm run import) uma vez antes.");
  let total = 0;
  for (const mod of modules) {
    const summary = path.resolve("resumos", `${mod.code}.md`);
    if (existsSync(summary)) {
      const summaryMd = readFileSync(summary, "utf8").replace(/\r\n/g, "\n");
      await db.module.update({ where: { id: mod.id }, data: { summaryMd } });
    }
    total += await importLessons(db, mod, new Map(mod.topics.map((t) => [t.key, t.id])));
  }
  console.log(`Resumo: ${modules.length} módulos · ${total} aulas (só resumos e aulas)`);
}

async function main() {
  const db = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }) });
  if (onlyLessons) {
    await syncLessons(db);
    await db.$disconnect();
    return;
  }
  const modules = readModules();
  const report = { created: 0, updated: 0, archived: 0, restored: 0, lessons: 0, archivedList: [] as string[] };

  for (const m of modules) {
    const mod = await db.module.upsert({
      where: { code: m.code },
      create: {
        code: m.code, slug: m.slug, name: m.name, block: m.block, weight: m.weight,
        priority: m.priority, examQuestions: m.examQuestions, order: m.order,
        guideMd: m.guideMd, summaryMd: m.summaryMd,
      },
      update: {
        slug: m.slug, name: m.name, block: m.block, weight: m.weight, priority: m.priority,
        examQuestions: m.examQuestions, order: m.order, guideMd: m.guideMd, summaryMd: m.summaryMd,
      },
    });

    const sectionIds = new Map<string, string>();
    for (const [i, title] of m.sections.entries()) {
      const s = await db.topicSection.upsert({
        where: { moduleId_title: { moduleId: mod.id, title } },
        create: { moduleId: mod.id, title, order: i },
        update: { order: i },
      });
      sectionIds.set(title, s.id);
    }

    const existing = await db.topic.findMany({ where: { moduleId: mod.id } });
    const byKey = new Map(existing.map((t) => [t.key, t]));
    const idByKey = new Map<string, string>();

    // Pais antes dos filhos (a ordem do arquivo já garante isso).
    for (const t of m.topics) {
      const data = {
        moduleId: mod.id,
        sectionId: t.section ? sectionIds.get(t.section)! : null,
        parentId: t.parentKey ? idByKey.get(t.parentKey) ?? null : null,
        text: t.text,
        order: t.order,
        archived: false,
      };
      const prev = byKey.get(t.key);
      if (prev) {
        if (prev.archived) report.restored++;
        else report.updated++;
        await db.topic.update({ where: { id: prev.id }, data });
        idByKey.set(t.key, prev.id);
      } else {
        const created = await db.topic.create({ data: { key: t.key, ...data } });
        report.created++;
        idByKey.set(t.key, created.id);
      }
    }

    const keep = new Set(m.topics.map((t) => t.key));
    for (const t of existing) {
      if (!keep.has(t.key) && !t.archived) {
        await db.topic.update({ where: { id: t.id }, data: { archived: true } });
        report.archived++;
        report.archivedList.push(`${m.code}: ${t.text}`);
      }
    }
    report.lessons += await importLessons(db, mod, idByKey);

    console.log(`✔ ${m.code} ${m.name} — ${m.topics.length} tópicos`);
  }

  console.log(
    `\nResumo: ${modules.length} módulos · ${report.created} criados · ${report.updated} atualizados · ` +
      `${report.restored} restaurados · ${report.archived} arquivados · ${report.lessons} aulas`,
  );
  if (report.archivedList.length) {
    console.log("\nArquivados (confira se não foi só uma edição de texto — o progresso neles fica guardado):");
    for (const a of report.archivedList) console.log(`  - ${a}`);
  }
  await db.$disconnect();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
