import Image from "next/image";
import { Star } from "lucide-react";
import { AVALIACOES, type Avaliacao } from "@/app/lib/conteudo";
import { cn } from "@/app/lib/cn";
import { Cabeca } from "./ui/Secao";
import { Reveal } from "./ui/Reveal";

/**
 * Avaliações reais de clientes, com o texto como foi escrito.
 * Foto de perfil, nome, mês e estrelas como no Google, sem link para a ficha.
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
    <figure className={cn("flex h-full flex-col gap-4 p-6 sm:p-7", className)}>
      <figcaption className="flex items-center gap-3 max-sm:flex-col max-sm:gap-2">
        {avaliacao.avatar ? (
          <Image src={avaliacao.avatar} alt="" width={40} height={40} className="h-10 w-10 rounded-full object-cover" />
        ) : (
          <span className="grid h-10 w-10 place-items-center rounded-full bg-azul text-sm font-semibold text-white" aria-hidden="true">
            {avaliacao.nome.charAt(0)}
          </span>
        )}
        <span className="leading-tight">
          <span className="block text-sm font-semibold text-ink">{avaliacao.nome}</span>
          <span className="block text-xs text-muted">{avaliacao.data}</span>
        </span>
      </figcaption>
      <span className="flex gap-0.5 text-amarelo max-sm:justify-center" role="img" aria-label={`${avaliacao.estrelas} de 5 estrelas`}>
        {Array.from({ length: avaliacao.estrelas }, (_, i) => (
          <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
        ))}
      </span>
      <blockquote
        className={cn(
          "leading-relaxed text-foreground",
          curta ? "font-heading text-2xl font-semibold leading-snug tracking-[-0.02em] text-ink" : "texto-justificado text-[1.0625rem]"
        )}
      >
        {avaliacao.texto}
      </blockquote>
    </figure>
  );
}
