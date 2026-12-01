// ── Contato da Santo Amaro ──────────────────────────────────────────────────
// FONTE ÚNICA do número, do endereço e das mensagens prontas do WhatsApp.
// Troque AQUI e muda no site inteiro (topo, seções, barra fixa, rodapé).
//
// Número em formato internacional, SÓ DÍGITOS: 55 + DDD + número.
// PENDENTE: (41) 3334-3060 é o número do site atual. Conferir se é o número
// oficial da loja que o Davison passou no grupo em 24/11.
export const WHATSAPP_NUMBER = "554133343060";
// Trocar para true quando o número for confirmado como o oficial da loja.
export const NUMERO_CONFIRMADO = false;
export const TELEFONE_DISPLAY = "(41) 3334-3060";
export const TELEFONE_HREF = "tel:+554133343060";
export const EMAIL = "gerencia@stamaro.com.br";

// URL pública do site (canonical, sitemap, Open Graph).
export const SITE_URL = "https://www.stamaro.com.br";

export const NOME = "Santo Amaro Auto Serviços";
export const NOME_COMPLETO = "Santo Amaro Auto Serviços e Acessórios";

export const ENDERECO = {
  rua: "Av. Marechal Floriano Peixoto, 2351",
  bairro: "Rebouças",
  cidade: "Curitiba",
  uf: "PR",
};
export const ENDERECO_LINHA = `${ENDERECO.rua}, ${ENDERECO.bairro}, ${ENDERECO.cidade}, ${ENDERECO.uf}`;

export const HORARIO = {
  longo: "Segunda a sexta, das 8h às 18h",
  curto: "Seg a sex, das 8h às 18h",
};

const enderecoMapa = `${ENDERECO.rua} - ${ENDERECO.bairro}, ${ENDERECO.cidade} - ${ENDERECO.uf}`;
export const MAPA_ROTA = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(enderecoMapa)}`;
export const MAPA_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(enderecoMapa)}&output=embed`;
// Trocar pelo link da ficha do Perfil da Empresa quando a ficha for conferida.
export const MAPA_FICHA = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${NOME} ${ENDERECO.rua} ${ENDERECO.cidade}`)}`;

// ── Mensagens prontas ───────────────────────────────────────────────────────
// Cada botão abre o WhatsApp com uma frase diferente: a loja sabe de qual
// serviço (e de qual oferta) veio cada conversa. "Vim pelo site" separa estas
// conversas das que chegam direto do anúncio.
export const MENSAGENS = {
  geral: "Olá! Vim pelo site da Santo Amaro e quero um orçamento.",
  vidro: "Olá! Vim pelo site e quero um orçamento de máquina de vidro elétrico. Meu carro é: ",
  farol: "Olá! Vim pelo site e quero um orçamento de farol, lanterna ou retrovisor. Meu carro é: ",
  checkup: "Olá! Vim pelo site e quero agendar o check-up gratuito. Placa e modelo: ",
  oferta_oleo: "Olá! Vim pelo site e quero a oferta de troca de óleo e filtro. Meu carro é: ",
  oferta_ar: "Olá! Vim pelo site e quero a oferta de higienização do ar-condicionado. Meu carro é: ",
  oferta_alinhamento: "Olá! Vim pelo site e quero a oferta de alinhamento 3D e balanceamento. Meu carro é: ",
  revisao: "Olá! Vim pelo site e quero um orçamento de revisão. Meu carro é: ",
  freios: "Olá! Vim pelo site e quero um orçamento de freios. Meu carro é: ",
  suspensao: "Olá! Vim pelo site e quero um orçamento de suspensão. Meu carro é: ",
  oleo: "Olá! Vim pelo site e quero um orçamento de troca de óleo e filtros. Meu carro é: ",
  alinhamento: "Olá! Vim pelo site e quero um orçamento de alinhamento e balanceamento. Meu carro é: ",
  ar: "Olá! Vim pelo site e quero um orçamento de ar-condicionado. Meu carro é: ",
  pneus: "Olá! Vim pelo site e quero um orçamento de pneus. Meu carro é: ",
} as const;

export type ServicoChave = keyof typeof MENSAGENS;

/** Monta um link wa.me, opcionalmente com uma mensagem pré-preenchida. */
export function whatsappLink(mensagem?: string) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return mensagem ? `${base}?text=${encodeURIComponent(mensagem)}` : base;
}

// ── Chegada pelo anúncio ────────────────────────────────────────────────────
// URL final do anúncio: stamaro.com.br/?servico=freios (ou #freios).
// A página rola até a seção e o botão fixo de WhatsApp usa a mensagem do serviço.
export const ORIGENS: Record<string, ServicoChave> = {
  "maquina-de-vidro": "vidro",
  vidro: "vidro",
  "vidros-e-acessorios": "farol",
  checkup: "checkup",
  ofertas: "geral",
  "oferta-oleo": "oferta_oleo",
  "oferta-ar": "oferta_ar",
  "oferta-alinhamento": "oferta_alinhamento",
  mecanica: "geral",
  revisao: "revisao",
  freios: "freios",
  suspensao: "suspensao",
  oleo: "oleo",
  alinhamento: "alinhamento",
  "ar-condicionado": "ar",
  pneus: "pneus",
};

/** Lê a seção de chegada (?servico= ou #) da URL atual. Só no navegador. */
export function lerChegada(search: string, hash: string) {
  const viaParametro = new URLSearchParams(search).get("servico");
  const chegada = (viaParametro || hash.replace("#", "")).toLowerCase();
  return {
    chegada: ORIGENS[chegada] ? chegada : "",
    servico: ORIGENS[chegada] ?? null,
    rolar: Boolean(viaParametro && ORIGENS[chegada]),
  };
}
