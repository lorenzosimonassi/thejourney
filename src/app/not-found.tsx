import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto grid max-w-md gap-4 py-20 text-center">
      <h1 className="text-[28px] font-semibold leading-[1.14] tracking-[-0.28px]">Página não encontrada</h1>
      <p className="text-muted-foreground">Esse endereço não existe ou o módulo mudou de nome no edital.</p>
      <Button asChild className="justify-self-center">
        <Link href="/">Voltar para Hoje</Link>
      </Button>
    </div>
  );
}
