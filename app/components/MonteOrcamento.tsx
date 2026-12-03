"use client";

import { useId, useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { HORARIO, MENSAGENS, whatsappLink, type ServicoChave } from "@/app/lib/contact";
import { OPCOES_ORCAMENTO } from "@/app/lib/conteudo";
import { BLOCOS } from "@/app/lib/site";
import { useChegada } from "./Chegada";
import { botao } from "./ui/Botoes";
import { WhatsAppIcon } from "./ui/Icones";

// Quem chega por um anúncio de oferta já vê o serviço correspondente escolhido.
const SERVICO_DA_OFERTA: Partial<Record<ServicoChave, ServicoChave>> = {
  oferta_oleo: "oleo",
  oferta_ar: "ar",
  oferta_alinhamento: "alinhamento",
};

const opcoes = OPCOES_ORCAMENTO.filter((o) => !o.checkup || BLOCOS.checkup);

const campo =
  "h-12 w-full rounded-xl border border-border bg-white px-4 text-base text-foreground placeholder:text-muted/70 focus:border-azul focus:outline-none focus:ring-2 focus:ring-azul-soft";

/**
 * Fechamento da página: a pessoa escolhe o serviço, digita carro e placa (se
 * quiser) e a mensagem sai pronta no WhatsApp. Nada é guardado no site, e o
 * texto digitado não vai para o rastreamento.
 */
export function MonteOrcamento() {
  const id = useId();
  const { servico: servicoChegada } = useChegada();
  const sugerido = servicoChegada ? (SERVICO_DA_OFERTA[servicoChegada] ?? servicoChegada) : "";
  const [escolha, setEscolha] = useState<string | null>(null);
  const [carro, setCarro] = useState("");
  const [placa, setPlaca] = useState("");

  const selecionado = escolha ?? (opcoes.some((o) => o.chave === sugerido) ? sugerido : "");
  const opcao = opcoes.find((o) => o.chave === selecionado);

  let mensagem = !opcao
    ? MENSAGENS.geral
    : opcao.checkup
      ? "Olá! Vim pelo site e quero agendar o check-up gratuito."
      : `Olá! Vim pelo site e quero um orçamento de ${opcao.frase}.`;
  if (carro.trim()) mensagem += ` Carro: ${carro.trim()}.`;
  if (placa.trim()) mensagem += ` Placa: ${placa.trim().toUpperCase()}.`;

  return (
    <section id="orcamento" aria-labelledby="t-orcamento" className="px-3 pb-3 sm:px-4 sm:pb-4">
      <div className="mx-auto grid max-w-6xl items-center gap-10 rounded-[32px] bg-ink px-6 py-14 text-white sm:px-10 md:py-20 lg:grid-cols-2 lg:gap-16 lg:px-14">
        <div>
          <h2 id="t-orcamento" className="text-[clamp(1.9rem,5vw,2.9rem)] font-bold leading-[1.05]">
            Monte sua mensagem e mande pelo WhatsApp.
          </h2>
          <p className="texto-justificado mt-4 max-w-md text-[1.0625rem] leading-relaxed text-white/70">
            Sem cadastro: a mensagem sai pronta, é só enviar. Ou venha direto: {HORARIO.longo.toLowerCase()}.
          </p>
        </div>

        <div className="rounded-[24px] bg-white p-5 text-left text-foreground sm:p-7">
          <label htmlFor={`${id}-servico`} className="text-sm font-medium">
            Serviço
          </label>
          <div className="relative mt-2">
            <select
              id={`${id}-servico`}
              value={selecionado}
              onChange={(e) => setEscolha(e.target.value)}
              className={`${campo} appearance-none pr-10`}
            >
              <option value="">Escolha o serviço</option>
              {opcoes.map((o) => (
                <option key={o.chave} value={o.chave}>
                  {o.rotulo}
                </option>
              ))}
              <option value="geral">Outro serviço</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-[1.4fr_1fr]">
            <div>
              <label htmlFor={`${id}-carro`} className="text-sm font-medium">
                Carro <span className="font-normal text-muted">(opcional)</span>
              </label>
              <input
                id={`${id}-carro`}
                type="text"
                value={carro}
                onChange={(e) => setCarro(e.target.value)}
                maxLength={40}
                autoComplete="off"
                placeholder="Ex.: Onix 2019"
                className={`${campo} mt-2`}
              />
            </div>
            <div>
              <label htmlFor={`${id}-placa`} className="text-sm font-medium">
                Placa <span className="font-normal text-muted">(opcional)</span>
              </label>
              <input
                id={`${id}-placa`}
                type="text"
                value={placa}
                onChange={(e) => setPlaca(e.target.value.toUpperCase())}
                maxLength={8}
                autoComplete="off"
                autoCapitalize="characters"
                placeholder="ABC1D23"
                className={`${campo} mt-2 uppercase placeholder:normal-case`}
              />
            </div>
          </div>

          <a
            href={whatsappLink(mensagem)}
            target="_blank"
            rel="noopener noreferrer"
            data-wa={selecionado || "geral"}
            data-posicao="monte_orcamento"
            className={botao("primario", "group mt-6 w-full")}
          >
            <WhatsAppIcon size={18} />
            Enviar pelo WhatsApp
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
