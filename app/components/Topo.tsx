import Image from "next/image";
import { Check, MapPin } from "lucide-react";
import { ENDERECO } from "@/app/lib/contact";
import { FOTO_FACHADA } from "@/app/lib/conteudo";
import { BotaoLigar, BotaoWhatsApp } from "./ui/Botoes";
import { Rotulo } from "./ui/Secao";

const PROVAS = ["Sem hora marcada", "Orçamento antes do serviço", "Até 10x sem juros"];

export function Topo() {
  return (
    <section id="topo">
      <div className="mx-auto max-w-6xl px-5 pb-16 pt-10 md:px-8 md:pb-24 md:pt-16">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-16">
          <div>
            <Rotulo>
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              {ENDERECO.bairro}, {ENDERECO.cidade}
            </Rotulo>
            <h1 className="mt-6 text-[clamp(2.3rem,7vw,3.9rem)] font-bold leading-[1.04] tracking-[-0.035em] text-ink">
              Seu carro resolvido hoje: vidro, acessórios e mecânica.
            </h1>
          </div>

          <div>
            <p className="texto-justificado text-[1.0625rem] leading-relaxed text-muted">
              Conserto de máquina de vidro elétrico, revisão, freios e suspensão. Chegue sem agendar e aprove o orçamento antes do
              serviço.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col">
              <BotaoWhatsApp posicao="topo" className="lg:w-full">
                Pedir orçamento no WhatsApp
              </BotaoWhatsApp>
              <BotaoLigar posicao="topo" className="lg:w-full" />
            </div>
          </div>
        </div>

        <figure className="mt-10 md:mt-14">
          <div className="overflow-hidden rounded-[28px] border border-border bg-surface">
            <Image
              src={FOTO_FACHADA.src}
              alt={FOTO_FACHADA.alt}
              width={FOTO_FACHADA.largura}
              height={FOTO_FACHADA.altura}
              priority
              sizes="(min-width: 1152px) 1088px, 100vw"
              className="aspect-[4/3] w-full object-cover object-[42%_50%] sm:aspect-auto"
            />
          </div>
          <figcaption className="mt-4 flex flex-col gap-3 text-sm text-muted max-sm:items-center md:flex-row md:items-center md:justify-between">
            <span>
              <span className="font-medium text-ink">{ENDERECO.rua}</span> · 27 anos no mesmo endereço
            </span>
            <ul className="flex flex-wrap gap-x-5 gap-y-2 max-sm:justify-center">
              {PROVAS.map((p) => (
                <li key={p} className="flex items-center gap-1.5">
                  <Check className="h-4 w-4 text-azul" strokeWidth={2.5} aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
