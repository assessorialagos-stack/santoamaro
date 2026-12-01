import Image from "next/image";
import { Check, MapPin } from "lucide-react";
import { ENDERECO } from "@/app/lib/contact";
import { FOTOS_LOJA } from "@/app/lib/conteudo";
import { BotaoLigar, BotaoWhatsApp } from "./ui/Botoes";
import { Rotulo } from "./ui/Secao";
import { Pendente } from "./ui/Pendente";

const PROVAS = ["Sem hora marcada", "Orçamento antes do serviço", "Até 10x sem juros"];

export function Topo() {
  const foto = FOTOS_LOJA[0];

  return (
    <section id="topo" className="relative">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-10 md:px-8 md:pb-24 md:pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div>
          <Rotulo>
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            {ENDERECO.bairro}, {ENDERECO.cidade}
          </Rotulo>

          <h1 className="mt-6 text-[clamp(2.6rem,8.5vw,4.25rem)] font-bold leading-[1.03] tracking-[-0.035em] text-ink">
            Vidro e mecânica no <span className="marca-texto">mesmo lugar</span>.
          </h1>

          <p className="mt-6 max-w-xl text-[1.125rem] leading-relaxed text-muted">
            Chegue sem agendar. Conserto de máquina de vidro elétrico, revisão, freios e suspensão, com o orçamento aprovado por você
            antes de a gente começar.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <BotaoWhatsApp posicao="topo">Pedir orçamento no WhatsApp</BotaoWhatsApp>
            <BotaoLigar posicao="topo" />
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2.5 text-sm text-muted">
            {PROVAS.map((p) => (
              <li key={p} className="flex items-center gap-2">
                <Check className="h-4 w-4 text-azul" strokeWidth={2.5} aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
        </div>

        {foto && (
          <figure className="relative">
            <div className="overflow-hidden rounded-[28px] border border-border bg-surface">
              <Image
                src={foto.src}
                alt={foto.alt}
                width={foto.largura}
                height={foto.altura}
                priority
                sizes="(min-width: 1024px) 520px, 100vw"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <figcaption className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center gap-x-2 gap-y-1 rounded-2xl bg-white/95 px-4 py-3 text-sm shadow-[0_8px_24px_rgba(15,21,51,0.12)] backdrop-blur sm:right-auto">
              <span className="font-semibold text-ink">27 anos no mesmo endereço</span>
              <span className="text-muted">{ENDERECO.rua}</span>
              {foto.pendente && <Pendente>{foto.pendente}</Pendente>}
            </figcaption>
          </figure>
        )}
      </div>
    </section>
  );
}
