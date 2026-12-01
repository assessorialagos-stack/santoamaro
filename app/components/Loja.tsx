import Image from "next/image";
import { FOTOS_LOJA, GARANTIA, PAGAMENTO } from "@/app/lib/conteudo";
import { ENDERECO } from "@/app/lib/contact";
import { Cabeca } from "./ui/Secao";
import { Reveal } from "./ui/Reveal";
import { Pendente } from "./ui/Pendente";

/** A loja, garantia e pagamento num quadro único de fatos. */
export function Loja() {
  const fatos: { forte: string; texto: string; pendente?: string | null }[] = [
    { forte: "27 anos", texto: `no mesmo endereço, no ${ENDERECO.bairro}` },
    { forte: "20 vagas", texto: "de estacionamento na frente da loja" },
    { forte: "Sala de espera", texto: "climatizada, com Wi-Fi e TV" },
    {
      forte: "Garantia",
      texto: GARANTIA.prazo ? `de ${GARANTIA.prazo} em todos os serviços` : "em todos os serviços",
      pendente: GARANTIA.prazo ? null : "Prazo da garantia",
    },
    { forte: "Até 10x", texto: "sem juros no cartão. Pix e débito também", pendente: PAGAMENTO.pendente },
    { forte: "Orçamento", texto: "sem compromisso, aprovado antes do serviço" },
  ];
  const [balcao, ...outrasFotos] = FOTOS_LOJA;

  return (
    <section id="estrutura" aria-labelledby="t-estrutura">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <Cabeca
              id="t-estrutura"
              rotulo="A loja"
              titulo="Estrutura para resolver e para você esperar com conforto."
              texto="Vidro, mecânica e acessórios no mesmo endereço. Sem surpresa no preço: você sabe o valor e aprova antes."
            />
            {balcao && (
              <figure className="mt-8">
                <div className="overflow-hidden rounded-[24px] border border-border bg-surface">
                  <Image
                    src={balcao.src}
                    alt={balcao.alt}
                    width={balcao.largura}
                    height={balcao.altura}
                    sizes="(min-width: 1024px) 440px, 100vw"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
                <figcaption className="mt-3 text-sm text-muted">
                  {balcao.legenda}
                  {balcao.pendente && <Pendente>{balcao.pendente}</Pendente>}
                </figcaption>
              </figure>
            )}
          </div>
          <Reveal>
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[24px] border border-border bg-border">
              {fatos.map((f) => (
                <div key={f.forte} className="bg-white p-5 sm:p-7">
                  <dt className="font-heading text-[1.6rem] font-bold leading-tight tracking-[-0.035em] text-ink sm:text-3xl">{f.forte}</dt>
                  <dd className="mt-1.5 text-sm leading-snug text-muted sm:text-[0.95rem]">
                    {f.texto}
                    {f.pendente && <Pendente>{f.pendente}</Pendente>}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        {outrasFotos.length > 0 && (
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
            {outrasFotos.map((f) => (
              <figure key={f.src} className="overflow-hidden rounded-2xl border border-border">
                <Image src={f.src} alt={f.alt} width={f.largura} height={f.altura} sizes="(min-width: 768px) 25vw, 50vw" className="aspect-[4/3] w-full object-cover" />
              </figure>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
