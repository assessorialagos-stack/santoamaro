import Image from "next/image";
import { AVALIACOES, type Avaliacao } from "@/app/lib/conteudo";
import { cn } from "@/app/lib/cn";
import { Cabeca } from "./ui/Secao";
import { Reveal } from "./ui/Reveal";

/**
 * Avaliações reais de clientes, com o texto como foi escrito.
 * Sem estrelas, sem nota e sem link para o Google (decisão do time).
 * Sem avaliações cadastradas, a seção não aparece.
 */
export function Avaliacoes() {
  if (AVALIACOES.length === 0) return null;

  const destaque = AVALIACOES.find((a) => a.foto);
  const demais = AVALIACOES.filter((a) => a !== destaque);

  return (
    <section id="avaliacoes" aria-labelledby="t-avaliacoes" className="bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <Cabeca id="t-avaliacoes" rotulo="Avaliações" titulo="O que dizem os clientes." />

        <div className={cn("mt-10 grid gap-4 md:mt-12", destaque && "lg:grid-cols-[0.9fr_1.1fr]")}>
          {destaque?.foto && (
            <Reveal className="h-full">
              <div className="flex h-full flex-col overflow-hidden rounded-[24px] border border-border bg-white">
                <Image
                  src={destaque.foto.src}
                  alt={destaque.foto.alt}
                  width={destaque.foto.largura}
                  height={destaque.foto.altura}
                  sizes="(min-width: 1024px) 480px, 100vw"
                  className="aspect-[4/3] w-full object-cover"
                />
                <Depoimento avaliacao={destaque} className="flex-1" />
              </div>
            </Reveal>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            {demais.map((a, i) => (
              <Reveal key={a.nome} delay={i * 0.05} className={cn("h-full", a.texto.length > 100 && "sm:col-span-2")}>
                <div className="h-full rounded-[24px] border border-border bg-white">
                  <Depoimento avaliacao={a} />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Depoimento({ avaliacao, className }: { avaliacao: Avaliacao; className?: string }) {
  const curta = avaliacao.texto.length < 60;
  return (
    <figure className={cn("flex h-full flex-col justify-between gap-6 p-6 sm:p-7", className)}>
      <blockquote
        className={cn(
          "leading-relaxed text-foreground",
          curta ? "font-heading text-2xl font-semibold leading-snug tracking-[-0.02em] text-ink" : "text-[1.0625rem]"
        )}
      >
        <span className="mr-0.5 font-heading text-amarelo" aria-hidden="true">
          “
        </span>
        {avaliacao.texto}
        <span className="ml-0.5 font-heading text-amarelo" aria-hidden="true">
          ”
        </span>
      </blockquote>
      <figcaption className="text-sm font-medium text-muted">{avaliacao.nome}</figcaption>
    </figure>
  );
}
