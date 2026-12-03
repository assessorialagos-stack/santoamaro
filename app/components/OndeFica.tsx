import { Navigation } from "lucide-react";
import { ENDERECO, HORARIO, MAPA_ROTA, TELEFONE_DISPLAY, TELEFONE_HREF } from "@/app/lib/contact";
import { FAQ, GARANTIA } from "@/app/lib/conteudo";
import { Rotulo } from "./ui/Secao";
import { Pendente } from "./ui/Pendente";
import { BotaoWhatsApp, botao } from "./ui/Botoes";
import { MapaSobDemanda } from "./MapaSobDemanda";
import { Perguntas } from "./Perguntas";

export function OndeFica() {
  const dados = [
    { rotulo: "Horário", valor: HORARIO.longo },
    { rotulo: "Atendimento", valor: "Por ordem de chegada, sem agendar" },
    { rotulo: "Estacionamento", valor: "20 vagas na frente da loja" },
  ];

  // Quando o prazo da garantia for informado, entra na resposta e a marca some.
  const perguntas = FAQ.map((f) => {
    if (f.pergunta.toLowerCase().includes("garantia") && GARANTIA.prazo) {
      return { pergunta: f.pergunta, resposta: `Sim, todos os serviços têm garantia de ${GARANTIA.prazo}.` };
    }
    return { pergunta: f.pergunta, resposta: f.resposta, pendente: f.pendente ? <Pendente>{f.pendente}</Pendente> : undefined };
  });

  return (
    <>
      <section id="onde-fica" aria-labelledby="t-local" className="bg-surface">
        <div className="mx-auto grid max-w-6xl gap-4 px-5 py-14 md:px-8 md:py-20 lg:grid-cols-2">
          <div className="rounded-[24px] border border-border bg-white p-7 sm:p-10">
            <Rotulo>Onde fica</Rotulo>
            <h2 id="t-local" className="mt-4 text-[clamp(1.25rem,2.2vw,1.5rem)] font-bold leading-[1.1] text-ink">
              {ENDERECO.rua}
            </h2>
            <p className="mt-2 text-muted">
              {ENDERECO.bairro}, {ENDERECO.cidade}, {ENDERECO.uf}
            </p>
            <dl className="mt-8 divide-y divide-border border-y border-border">
              {dados.map((d) => (
                <div key={d.rotulo} className="flex justify-between gap-6 py-3.5 text-sm">
                  <dt className="text-muted">{d.rotulo}</dt>
                  <dd className="text-right font-medium text-ink">{d.valor}</dd>
                </div>
              ))}
              <div className="flex justify-between gap-6 py-3.5 text-sm">
                <dt className="text-muted">Telefone e WhatsApp</dt>
                <dd>
                  <a href={TELEFONE_HREF} data-posicao="onde_fica" className="font-medium text-ink underline decoration-border-strong underline-offset-4">
                    {TELEFONE_DISPLAY}
                  </a>
                </dd>
              </div>
            </dl>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={MAPA_ROTA} target="_blank" rel="noopener noreferrer" data-mapa="como_chegar" className={botao("secundario")}>
                <Navigation className="h-4 w-4" aria-hidden="true" />
                Como chegar
              </a>
              <BotaoWhatsApp posicao="onde_fica">Chamar no WhatsApp</BotaoWhatsApp>
            </div>
          </div>
          <MapaSobDemanda />
        </div>
      </section>

      <section id="duvidas" aria-labelledby="t-duvidas">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:px-8 md:py-20 lg:grid-cols-[0.75fr_2fr] lg:gap-16">
          <div>
            <Rotulo>Dúvidas</Rotulo>
            <h2 id="t-duvidas" className="mt-4 text-[clamp(1.35rem,2.4vw,1.75rem)] font-bold leading-[1.08] text-ink">
              Perguntas frequentes.
            </h2>
          </div>
          <Perguntas itens={perguntas} />
        </div>
      </section>
    </>
  );
}
