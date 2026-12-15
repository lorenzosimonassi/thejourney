import type { Metadata } from "next";
import { getModuleOptions, getNotes } from "@/lib/data";
import { requireUser } from "@/lib/session";
import { NoteList } from "../_components/note-list";
import { SubPage } from "../_components/sub-page";

export const metadata: Metadata = { title: "Anotações" };

export default function NotesPage() {
  return (
    <SubPage title="Anotações">
      <Notes />
    </SubPage>
  );
}

async function Notes() {
  const user = await requireUser();
  const [notes, modules] = await Promise.all([getNotes(user.id), getModuleOptions()]);
  return <NoteList notes={notes} modules={modules} />;
}
