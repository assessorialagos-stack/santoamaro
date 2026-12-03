import { BLOCOS } from "@/app/lib/site";
import { cn } from "@/app/lib/cn";
import { Rotulo } from "./ui/Secao";
import { Reveal } from "./ui/Reveal";

const PASSOS = [
  { titulo: "Chame no WhatsApp", texto: "Mande a placa, o modelo e, se puder, uma foto ou vídeo do problema." },
  {
    titulo: "Receba o orçamento",
    texto: "A equipe responde com o orçamento, sem compromisso. Alguns serviços precisam de uma olhada no carro antes.",
  },
  { titulo: "Venha sem hora marcada", texto: "Atendemos por ordem de chegada, de segunda a sexta, das 8h às 18h." },
  ...(BLOCOS.pecaTrocada ? [{ titulo: "Veja a peça trocada", texto: "Na entrega, mostramos a peça que saiu do seu carro." }] : []),
];

export function ComoFunciona() {
  return (
    <section id="como-funciona" aria-labelledby="t-como" className="border-t border-border">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:px-8 md:py-16 lg:grid-cols-[0.75fr_2fr] lg:gap-16">
        <div>
          <Rotulo>Como funciona</Rotulo>
          <h2 id="t-como" className="mt-4 text-[clamp(1.35rem,2.4vw,1.75rem)] font-bold leading-[1.08] text-ink">
            Orçamento antes, serviço depois.
          </h2>
        </div>
        <ol className={cn("grid gap-8 sm:gap-6", PASSOS.length === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-3")}>
          {PASSOS.map((passo, i) => (
            <li key={passo.titulo}>
              <Reveal delay={i * 0.06}>
                <span className="grid h-8 w-8 max-sm:mx-auto place-items-center rounded-lg border border-border text-sm font-semibold text-azul">
                  {i + 1}
                </span>
                <h3 className="mt-4 text-base font-semibold tracking-[-0.02em] text-ink">{passo.titulo}</h3>
                <p className="texto-justificado mt-2 text-[0.875rem] leading-relaxed text-muted">{passo.texto}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
