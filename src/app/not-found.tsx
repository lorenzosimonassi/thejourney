import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto grid max-w-md gap-4 py-20 text-center">
      <h1 className="text-4xl font-bold leading-tight">Página não encontrada</h1>
      <p className="text-muted-foreground">Esse endereço não existe ou o módulo mudou de nome no edital.</p>
      <Button asChild className="justify-self-center">
        <Link href="/">Voltar ao Mundinho</Link>
      </Button>
    </div>
  );
}
