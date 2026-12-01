import { Star } from "lucide-react";
import { AVALIACOES } from "@/app/lib/conteudo";
import { MAPA_FICHA } from "@/app/lib/contact";
import { Cabeca } from "./ui/Secao";
import { botao } from "./ui/Botoes";

/** Avaliações reais do Google. Sem avaliações cadastradas, a seção não aparece. */
export function Avaliacoes() {
  if (AVALIACOES.length === 0) return null;

  return (
    <section id="avaliacoes" aria-labelledby="t-avaliacoes" className="bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <Cabeca id="t-avaliacoes" rotulo="Avaliações no Google" titulo="O que dizem os clientes." />
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {AVALIACOES.map((a) => (
            <figure key={a.nome + a.texto.slice(0, 12)} className="rounded-[24px] border border-border bg-white p-7">
              <span className="flex gap-0.5 text-amarelo" aria-label={`${a.estrelas} de 5 estrelas`}>
                {Array.from({ length: a.estrelas }, (_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
                ))}
              </span>
              <blockquote className="mt-4 leading-relaxed text-foreground">{a.texto}</blockquote>
              <figcaption className="mt-5 text-sm font-semibold text-ink">{a.nome}</figcaption>
            </figure>
          ))}
        </div>
        <a href={MAPA_FICHA} target="_blank" rel="noopener noreferrer" data-mapa="ver_avaliacoes" className={botao("secundario", "mt-8")}>
          Ver todas no Google
        </a>
      </div>
    </section>
  );
}
