import { ArrowRight, Phone } from "lucide-react";
import { cn } from "@/app/lib/cn";
import { MENSAGENS, TELEFONE_DISPLAY, TELEFONE_HREF, whatsappLink, type ServicoChave } from "@/app/lib/contact";
import { WhatsAppIcon } from "./Icones";

type Variante = "primario" | "secundario" | "claro";

const base =
  "inline-flex h-12 items-center justify-center gap-2 rounded-xl px-5 text-[0.875rem] font-semibold transition duration-200 active:scale-[0.98] sm:whitespace-nowrap";

const variantes: Record<Variante, string> = {
  primario: "bg-ink text-white hover:bg-ink-soft",
  secundario: "border border-border-strong bg-white text-foreground hover:bg-surface",
  claro: "bg-white text-ink hover:bg-azul-soft",
};

export function botao(variante: Variante, className?: string) {
  return cn(base, variantes[variante], className);
}

/**
 * Link de WhatsApp com mensagem pronta. `data-wa` e `data-posicao` alimentam o
 * evento clique_whatsapp (ver app/lib/tracking.ts).
 */
export function WhatsAppLink({
  servico = "geral",
  mensagem,
  posicao,
  className,
  children,
  "aria-label": ariaLabel,
}: {
  servico?: ServicoChave;
  mensagem?: string;
  posicao: string;
  className?: string;
  children: React.ReactNode;
  "aria-label"?: string;
}) {
  return (
    <a
      href={whatsappLink(mensagem ?? MENSAGENS[servico])}
      target="_blank"
      rel="noopener noreferrer"
      data-wa={servico}
      data-posicao={posicao}
      className={className}
      aria-label={ariaLabel}
    >
      {children}
    </a>
  );
}

/** Botão principal de WhatsApp. */
export function BotaoWhatsApp({
  servico = "geral",
  posicao,
  children,
  variante = "primario",
  className,
}: {
  servico?: ServicoChave;
  posicao: string;
  children: React.ReactNode;
  variante?: Variante;
  className?: string;
}) {
  return (
    <WhatsAppLink servico={servico} posicao={posicao} className={botao(variante, cn("group", className))}>
      <WhatsAppIcon size={18} />
      {children}
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
    </WhatsAppLink>
  );
}

/** Botão de ligação. */
export function BotaoLigar({ posicao, className }: { posicao: string; className?: string }) {
  return (
    <a href={TELEFONE_HREF} data-posicao={posicao} className={botao("secundario", className)}>
      <Phone className="h-4 w-4" aria-hidden="true" />
      Ligar {TELEFONE_DISPLAY}
    </a>
  );
}
