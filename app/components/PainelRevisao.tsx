import { ChevronDown } from "lucide-react";
import { REVISAO } from "@/app/lib/site";
import { pendencias } from "@/app/lib/conteudo";

/**
 * Faixa fina no topo, só no modo de revisão. Abre a lista do que a loja ainda
 * precisa confirmar, para a página em si ficar limpa.
 */
export function PainelRevisao() {
  if (!REVISAO) return null;
  const itens = pendencias();

  return (
    <details className="group border-b border-amarelo/50 bg-amarelo-soft text-[13px] text-[#5c4400]">
      <summary className="mx-auto flex max-w-6xl cursor-pointer items-center justify-center gap-2 px-5 py-2 text-center">
        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-amarelo" aria-hidden="true" />
        <span>
          <strong className="font-semibold">Versão de revisão.</strong> {itens.length} itens aguardam a loja.{" "}
          <span className="underline underline-offset-2">Ver lista</span>
        </span>
        <ChevronDown className="h-3.5 w-3.5 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
      </summary>
      <ol className="mx-auto grid max-w-3xl list-decimal gap-1.5 px-10 pb-4 pt-1 marker:text-[#a07a00]">
        {itens.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ol>
    </details>
  );
}
