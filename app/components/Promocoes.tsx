import { ArrowUpRight } from "lucide-react";
import { BLOCOS } from "@/app/lib/site";
import { CHECKUP, OFERTAS } from "@/app/lib/conteudo";
import { Cabeca } from "./ui/Secao";
import { Reveal } from "./ui/Reveal";
import { Pendente } from "./ui/Pendente";
import { WhatsAppLink } from "./ui/Botoes";

const linha =
  "group grid gap-4 px-6 py-6 transition hover:bg-surface sm:grid-cols-[1fr_auto] sm:items-center sm:gap-10 sm:px-8";

/** Ofertas como uma tabela de preços de oficina: nome, detalhe e valor. */
export function Promocoes() {
  if (!BLOCOS.ofertas && !BLOCOS.checkup) return null;

  const titulo = BLOCOS.ofertas ? "Ofertas do período" : "Check-up gratuito";
  const texto = OFERTAS.validoAte
    ? `Válidas até ${OFERTAS.validoAte}, com vagas limitadas por dia.`
    : "Vagas limitadas por dia.";

  return (
    <section id="ofertas" aria-labelledby="t-ofertas">
      <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
        <Cabeca
          id="t-ofertas"
          rotulo="Fim de ano"
          titulo={titulo}
          texto={
            <>
              {texto}
              {!OFERTAS.validoAte && <Pendente>Data final das ofertas de fim de ano (pergunta 11)</Pendente>}
            </>
          }
        />

        <Reveal className="mt-10 md:mt-12">
          <ul className="divide-y divide-border overflow-hidden rounded-[24px] border border-border bg-white">
            {BLOCOS.checkup && (
              <li id="checkup" className="bg-amarelo-soft/70">
                <WhatsAppLink servico="checkup" posicao="checkup" className={linha}>
                  <span>
                    <span className="block text-base font-semibold tracking-[-0.02em] text-ink">
                      Check-up gratuito antes de viajar
                      {CHECKUP.pendente && <Pendente>{CHECKUP.pendente}</Pendente>}
                    </span>
                    <span className="texto-justificado mt-1 block text-[0.875rem] leading-relaxed text-muted">
                      Verificamos {CHECKUP.itens.join(", ").toLowerCase().replace(/, ([^,]*)$/, " e $1")}. O resultado chega no seu
                      WhatsApp, com foto e orçamento, e você só paga o que aprovar. Agendamento pelo WhatsApp.
                    </span>
                  </span>
                  <Preco valor="Grátis" acao="Agendar" />
                </WhatsAppLink>
              </li>
            )}
            {BLOCOS.ofertas &&
              OFERTAS.itens.map((o) => (
                <li key={o.id} id={o.id}>
                  <WhatsAppLink servico={o.servico} posicao="ofertas" className={linha}>
                    <span>
                      <span className="block text-base font-semibold tracking-[-0.02em] text-ink">
                        {o.titulo}
                        {o.pendente && <Pendente>{o.pendente}</Pendente>}
                      </span>
                      <span className="texto-justificado mt-1 block text-[0.875rem] text-muted">{o.descricao}</span>
                    </span>
                    <Preco valor={o.preco} prefixo={o.prefixo} acao="Quero" />
                  </WhatsAppLink>
                </li>
              ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

function Preco({ valor, prefixo, acao }: { valor: string; prefixo?: string | null; acao: string }) {
  return (
    <span className="flex items-center justify-between gap-6 max-sm:flex-col max-sm:gap-3 sm:justify-end">
      <span className="sm:text-right">
        {prefixo && <span className="block text-xs text-muted">{prefixo}</span>}
        <span className="font-heading text-xl font-bold tabular-nums tracking-[-0.03em] text-ink">{valor}</span>
      </span>
      <span className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-1.5 text-sm font-medium text-ink transition group-hover:border-ink">
        {acao}
        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
      </span>
    </span>
  );
}
