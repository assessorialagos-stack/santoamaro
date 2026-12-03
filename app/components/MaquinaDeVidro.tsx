import { ArrowRight } from "lucide-react";
import { Cabeca } from "./ui/Secao";
import { Reveal } from "./ui/Reveal";
import { WhatsAppLink } from "./ui/Botoes";
import { SintomasVidro } from "./SintomasVidro";

/** Porta em traço com o vidro subindo e descendo (ilustração própria, sem banco de imagem nem IA). */
function PortaEmTraco() {
  const tinta = "#0f1533";
  return (
    <svg viewBox="0 0 420 300" className="h-auto w-full" role="img" aria-label="Desenho de uma porta de carro com o vidro elétrico subindo e descendo">
      <defs>
        <clipPath id="vao-janela">
          <path d="M92 150 L166 80 H346 V164 H92 Z" />
        </clipPath>
      </defs>
      <path d="M86 162 q-30 -2 -36 16 q-3 11 10 11 h28" fill="none" stroke={tinta} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M56 146 L154 52 H360 Q376 52 376 68 V258 Q376 274 360 274 H72 Q56 274 56 258 Z" fill="#fff" stroke={tinta} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M92 150 L166 80 H346 V164 H92 Z" fill="#eef0f8" />
      <g clipPath="url(#vao-janela)">
        <g className="animate-vidro">
          <path d="M96 150 L168 84 H342 V164 H96 Z" fill="#cdd6f2" />
          <path d="M196 96 L158 142 M222 96 L178 150" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
        </g>
      </g>
      <path d="M92 150 L166 80 H346 V164 H92 Z" fill="none" stroke={tinta} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M72 200 H360" stroke={tinta} strokeOpacity="0.18" strokeWidth="2" />
      <rect x="290" y="184" width="50" height="10" rx="5" fill="none" stroke={tinta} strokeWidth="2" />
      <circle cx="140" cy="232" r="16" fill="#f8c81a" />
      <path d="M140 222 l-6 7 h12 z M140 242 l-6 -7 h12 z" fill={tinta} />
    </svg>
  );
}

export function MaquinaDeVidro() {
  return (
    <section id="maquina-de-vidro" aria-labelledby="t-vidro" className="bg-surface">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 md:px-8 md:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div>
          <Cabeca
            id="t-vidro"
            rotulo="Especialidade da casa"
            titulo="O vidro elétrico parou? A gente conserta a máquina."
            texto="Conserto e instalação de máquina de vidro elétrico, o mecanismo que sobe e desce o vidro. É o serviço em que a Santo Amaro é referência em Curitiba, com clientes de toda a Região Metropolitana."
          />
          <SintomasVidro />
          <WhatsAppLink
            servico="farol"
            posicao="maquina_de_vidro"
            className="group mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-muted transition hover:text-ink"
          >
            Também trocamos faróis, lanternas e retrovisores
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </WhatsAppLink>
        </div>

        <Reveal>
          <figure className="rounded-[28px] border border-border bg-white p-6 sm:p-10">
            <PortaEmTraco />
            <figcaption className="texto-justificado mt-6 border-t border-border pt-5 text-sm leading-relaxed text-muted">
              Dica: mande um vídeo curto do vidro pelo WhatsApp. Ajuda a equipe a adiantar o orçamento.
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
