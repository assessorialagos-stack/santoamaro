import { ArrowUpRight } from "lucide-react";
import { SERVICOS } from "@/app/lib/conteudo";
import { Cabeca } from "./ui/Secao";
import { Reveal } from "./ui/Reveal";
import { WhatsAppLink } from "./ui/Botoes";

/** Serviços em lista limpa, duas colunas, cada linha leva ao WhatsApp com a mensagem do serviço. */
export function Mecanica() {
  return (
    <section id="mecanica" aria-labelledby="t-mecanica" className="bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
        <Cabeca
          id="t-mecanica"
          rotulo="Mecânica rápida e revisão"
          titulo="A manutenção do dia a dia, num lugar só."
          texto="Orçamento antes de começar. Carros nacionais e importados de todas as marcas, incluindo SUVs, picapes e utilitários."
        />

        <Reveal className="mt-10 md:mt-12">
          <ul className="grid gap-px overflow-hidden rounded-[24px] border border-border bg-border md:grid-cols-2">
            {SERVICOS.map((s) => (
              <li key={s.id} id={s.id} className="bg-white">
                <WhatsAppLink
                  servico={s.servico}
                  posicao="mecanica"
                  className="group flex h-full items-start justify-between gap-6 p-6 max-sm:flex-col max-sm:items-center max-sm:gap-4 transition hover:bg-surface sm:p-7"
                  aria-label={`${s.titulo}: pedir orçamento pelo WhatsApp`}
                >
                  <span>
                    <span className="block text-base font-semibold tracking-[-0.02em] text-ink">{s.titulo}</span>
                    <span className="texto-justificado mt-1.5 block text-[0.875rem] leading-relaxed text-muted">{s.descricao}</span>
                  </span>
                  <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-border text-muted transition group-hover:border-ink group-hover:bg-ink group-hover:text-white">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </WhatsAppLink>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
