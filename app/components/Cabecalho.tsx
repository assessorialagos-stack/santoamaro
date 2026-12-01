import Image from "next/image";
import { Phone } from "lucide-react";
import { NOME_COMPLETO, TELEFONE_DISPLAY, TELEFONE_HREF } from "@/app/lib/contact";
import { BLOCOS } from "@/app/lib/site";
import { WhatsAppLink, botao } from "./ui/Botoes";
import { WhatsAppIcon } from "./ui/Icones";

const LINKS = [
  { href: "#maquina-de-vidro", rotulo: "Máquina de vidro" },
  ...(BLOCOS.ofertas || BLOCOS.checkup ? [{ href: "#ofertas", rotulo: "Ofertas" }] : []),
  { href: "#mecanica", rotulo: "Mecânica" },
  { href: "#onde-fica", rotulo: "Onde fica" },
];

export function Cabecalho() {
  return (
    <header className="relative z-30 border-b border-border bg-white/90 backdrop-blur md:sticky md:top-0">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 md:h-[72px] md:px-8">
        <a href="#topo" aria-label={`${NOME_COMPLETO}, início`} className="shrink-0">
          <Image src="/img/logo-santo-amaro.png" alt={NOME_COMPLETO} width={440} height={89} priority className="h-8 w-auto md:h-9" />
        </a>

        <nav aria-label="Seções" className="hidden items-center gap-8 lg:flex">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="text-sm font-medium text-muted transition hover:text-ink">
              {l.rotulo}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={TELEFONE_HREF}
            data-posicao="cabecalho"
            className="hidden items-center gap-2 px-2 text-sm font-medium text-foreground transition hover:text-azul sm:inline-flex"
          >
            <Phone className="h-4 w-4 text-muted" aria-hidden="true" />
            {TELEFONE_DISPLAY}
          </a>
          <WhatsAppLink posicao="cabecalho" className={botao("primario", "h-10 px-4 text-sm")} aria-label="Pedir orçamento pelo WhatsApp">
            <WhatsAppIcon size={16} />
            Orçamento
          </WhatsAppLink>
        </div>
      </div>
    </header>
  );
}
