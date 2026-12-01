// Eventos para o Google Tag Manager (padrão Lagos: o GTM é a fonte única de
// tags). O site só empurra eventos no dataLayer; quem decide para onde vão
// (GA4, conversões do Google Ads, Clarity) é o contêiner do GTM.
//
// Eventos:
//   clique_whatsapp  { servico, posicao, servico_chegada }
//   clique_ligacao   { posicao, servico_chegada }
//   clique_mapa      { destino }
//
// Nunca mandar placa, modelo do carro ou qualquer texto digitado pela pessoa.

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export function track(event: string, params: Record<string, string> = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
}
