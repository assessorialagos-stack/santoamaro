"use client";

import { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import { cn } from "@/app/lib/cn";
import { TELEFONE_HREF } from "@/app/lib/contact";
import { useChegada } from "./Chegada";
import { WhatsAppLink, botao } from "./ui/Botoes";
import { WhatsAppIcon } from "./ui/Icones";

/**
 * Contato sempre à mão, aparecendo depois do topo (no topo já há os botões).
 * Celular: barra fina no rodapé com WhatsApp e ligação.
 * Desktop: botão redondo de WhatsApp no canto, como no site da Lagos.
 * Quem chegou por um anúncio de serviço (?servico=...) recebe a mensagem daquele serviço.
 */
export function BarraContato() {
  const { servico } = useChegada();
  const [noTopo, setNoTopo] = useState(true);

  useEffect(() => {
    const topo = document.getElementById("topo");
    if (!topo) return;
    const observador = new IntersectionObserver(([e]) => setNoTopo(e.isIntersecting), { rootMargin: "0px 0px -40% 0px" });
    observador.observe(topo);
    return () => observador.disconnect();
  }, []);

  const escondido = noTopo && "pointer-events-none translate-y-4 opacity-0";

  return (
    <>
      <div
        className={cn(
          "fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-border bg-white/95 px-3 pb-[calc(10px+env(safe-area-inset-bottom))] pt-2.5 backdrop-blur transition duration-300 lg:hidden",
          escondido
        )}
      >
        <WhatsAppLink servico={servico ?? "geral"} posicao="barra_fixa" className={botao("primario", "flex-1")}>
          <WhatsAppIcon size={18} />
          Chamar no WhatsApp
        </WhatsAppLink>
        <a href={TELEFONE_HREF} data-posicao="barra_fixa" aria-label="Ligar para a Santo Amaro" className={botao("secundario", "w-12 px-0")}>
          <Phone className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>

      <WhatsAppLink
        servico={servico ?? "geral"}
        posicao="botao_flutuante"
        aria-label="Chamar no WhatsApp"
        className={cn(
          "fixed bottom-7 right-7 z-40 hidden h-14 w-14 place-items-center rounded-full bg-whatsapp text-white shadow-[0_8px_28px_rgba(15,21,51,0.25)] transition duration-300 hover:scale-105 lg:grid",
          escondido
        )}
      >
        <WhatsAppIcon size={28} />
      </WhatsAppLink>
    </>
  );
}
