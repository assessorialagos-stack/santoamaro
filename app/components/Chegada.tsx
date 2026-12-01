"use client";

import { useEffect, useSyncExternalStore } from "react";
import { lerChegada } from "@/app/lib/contact";
import { track } from "@/app/lib/tracking";

// Lê a seção de chegada do anúncio (?servico=freios ou #freios) da URL com que
// a pessoa ENTROU na página. Fica fixa depois: clicar no menu não muda a origem.
// No servidor não existe URL, então a primeira renderização é "sem chegada".
const URL_DE_ENTRADA = typeof window === "undefined" ? "|" : window.location.search + "|" + window.location.hash;
const CHEGADA = (() => {
  const [search, hash] = URL_DE_ENTRADA.split("|");
  return lerChegada(search, hash);
})();
const SEM_CHEGADA = lerChegada("", "");

const naoMuda = () => () => {};
export function useChegada() {
  return useSyncExternalStore(
    naoMuda,
    () => CHEGADA,
    () => SEM_CHEGADA
  );
}

/**
 * Comportamentos globais da página (montado uma vez no layout):
 * 1. Chegada por ?servico=: rola até a seção do serviço.
 * 2. Eventos de clique para o GTM: WhatsApp, ligação e mapa.
 */
export function ComportamentosGlobais() {
  const { chegada, rolar } = useChegada();

  useEffect(() => {
    if (!rolar) return;
    const alvo = document.getElementById(chegada);
    if (alvo) requestAnimationFrame(() => alvo.scrollIntoView({ block: "start" }));
  }, [chegada, rolar]);

  useEffect(() => {
    function aoClicar(evento: MouseEvent) {
      const link = (evento.target as Element | null)?.closest?.("a");
      if (!link) return;
      const posicao = link.dataset.posicao ?? "";
      const servicoChegada = CHEGADA.chegada;

      if (link.dataset.wa) {
        track("clique_whatsapp", { servico: link.dataset.wa, posicao, servico_chegada: servicoChegada });
      } else if (link.protocol === "tel:") {
        track("clique_ligacao", { posicao, servico_chegada: servicoChegada });
      } else if (link.dataset.mapa) {
        track("clique_mapa", { destino: link.dataset.mapa });
      }
    }
    document.addEventListener("click", aoClicar, true);
    return () => document.removeEventListener("click", aoClicar, true);
  }, []);

  return null;
}
