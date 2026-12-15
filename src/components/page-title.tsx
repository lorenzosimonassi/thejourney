import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export function PageTitle({ children, back }: { children: React.ReactNode; back?: { href: string; label: string } }) {
  return (
    <div className="grid gap-3">
      {back && (
        <Link href={back.href} className="-ml-3 inline-flex h-12 w-fit items-center gap-2 rounded-xl px-3 font-bold hover:bg-surface">
          <ArrowLeft className="size-6" aria-hidden /> {back.label}
        </Link>
      )}
      <h1 className="text-4xl font-bold leading-[1.1] tracking-tight md:text-5xl">{children}</h1>
    </div>
  );
}
