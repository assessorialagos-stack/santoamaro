import { REVISAO } from "@/app/lib/site";
import { cn } from "@/app/lib/cn";

/**
 * Marquinha "a confirmar" ao lado de uma informação que a loja ainda não
 * confirmou. Discreta de propósito: o detalhe aparece ao passar o mouse e na
 * lista do painel de revisão no topo. Só existe no modo de revisão.
 */
export function Pendente({ children, className }: { children: string; className?: string }) {
  if (!REVISAO) return null;
  return (
    <span
      title={children}
      className={cn(
        "ml-1.5 inline-flex -translate-y-px items-center gap-1 rounded-full bg-amarelo-soft px-2 py-0.5 align-middle font-sans text-[11px] font-medium tracking-normal text-[#7a5a00] ring-1 ring-amarelo/60",
        className
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-amarelo" aria-hidden="true" />a confirmar
      <span className="sr-only">: {children}</span>
    </span>
  );
}
