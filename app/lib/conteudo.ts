// ── Conteúdo da página ──────────────────────────────────────────────────────
// Textos, ofertas, serviços e perguntas ficam aqui para editar sem mexer no
// layout. Regra da conta (cliente em início de relação): só entra o que tem
// fonte. Campo com `null` = informação que a loja ainda não confirmou: na
// versão publicada ele simplesmente não aparece; na revisão vira marca amarela.

import { NUMERO_CONFIRMADO, TELEFONE_DISPLAY, type ServicoChave } from "./contact";
import { BLOCOS } from "./site";

// ── Ofertas de fim de ano (preços enviados pelo Davison em 17/11) ───────────
export const OFERTAS = {
  // Ex.: "31/12". Pergunta 11 da pré-estratégia.
  validoAte: null as string | null,
  itens: [
    {
      id: "oferta-oleo",
      servico: "oferta_oleo" as ServicoChave,
      titulo: "Troca de óleo e filtro do óleo",
      prefixo: "a partir de",
      preco: "R$ 229,90",
      descricao: "O valor final depende do óleo indicado para o seu carro.",
      pendente: "Óleo: óleos incluídos nos R$ 229,90 e carros fora da oferta (pergunta 1)" as string | null,
    },
    {
      id: "oferta-ar",
      servico: "oferta_ar" as ServicoChave,
      titulo: "Higienização do ar-condicionado + troca do filtro",
      prefixo: null,
      preco: "R$ 149,90",
      descricao: "Ar fraco ou com cheiro ruim? Limpeza do sistema e filtro novo.",
      pendente: "Ar-condicionado: filtro vale para qualquer modelo, método e tempo (pergunta 2)" as string | null,
    },
    {
      id: "oferta-alinhamento",
      servico: "oferta_alinhamento" as ServicoChave,
      titulo: "Alinhamento 3D e balanceamento",
      prefixo: null,
      preco: "R$ 119,90",
      descricao: "Volante torto ou carro puxando para um lado.",
      pendente: "Alinhamento: valor para SUV e picape, quatro rodas (pergunta 3)" as string | null,
    },
  ],
};

// ── Check-up gratuito (proposta aprovada "a princípio" em 18/11) ─────────────
export const CHECKUP = {
  itens: ["Freios", "Suspensão", "Pneus", "Óleo e filtros", "Bateria", "Luzes", "Ar-condicionado"],
  pendente: "Check-up: se continua em dezembro, itens verificados e vagas por dia (perguntas 4 e 5)" as string | null,
};

// ── Serviços de mecânica e acessórios ───────────────────────────────────────
export const SERVICOS: {
  id: string;
  servico: ServicoChave;
  titulo: string;
  descricao: string;
}[] = [
  {
    id: "revisao",
    servico: "revisao",
    titulo: "Revisão",
    descricao: "Revisão preventiva conforme a quilometragem do carro. Você aprova cada troca antes.",
  },
  {
    id: "freios",
    servico: "freios",
    titulo: "Freios",
    descricao: "Pastilha e disco. Barulho, pedal diferente ou carro puxando ao frear? Traga para avaliar.",
  },
  {
    id: "suspensao",
    servico: "suspensao",
    titulo: "Suspensão e amortecedor",
    descricao: "Barulho ao passar em buraco, carro batendo seco ou balançando demais.",
  },
  {
    id: "oleo",
    servico: "oleo",
    titulo: "Troca de óleo e filtros",
    descricao: "Óleo e filtros conforme a especificação do seu carro.",
  },
  {
    id: "alinhamento",
    servico: "alinhamento",
    titulo: "Alinhamento e balanceamento",
    descricao: "Alinhamento 3D. Volante torto, carro puxando ou pneu gastando de um lado só.",
  },
  {
    id: "ar-condicionado",
    servico: "ar",
    titulo: "Ar-condicionado",
    descricao: "Higienização e troca do filtro de cabine. Ar fraco ou com cheiro ruim?",
  },
  {
    id: "pneus",
    servico: "pneus",
    titulo: "Pneus",
    descricao: "Troca de pneus e avaliação do desgaste.",
  },
  {
    id: "vidros-e-acessorios",
    servico: "farol",
    titulo: "Faróis, lanternas e retrovisores",
    descricao: "Instalação e reparo, além de acessórios para o carro.",
  },
];

// ── Opções do "Monte seu orçamento" (topo da página) ────────────────────────
export const OPCOES_ORCAMENTO: { chave: ServicoChave; rotulo: string; frase: string; checkup?: boolean }[] = [
  { chave: "vidro", rotulo: "Máquina de vidro", frase: "conserto de máquina de vidro elétrico" },
  { chave: "revisao", rotulo: "Revisão", frase: "revisão" },
  { chave: "freios", rotulo: "Freios", frase: "freios" },
  { chave: "suspensao", rotulo: "Suspensão", frase: "suspensão e amortecedor" },
  { chave: "oleo", rotulo: "Troca de óleo", frase: "troca de óleo e filtros" },
  { chave: "alinhamento", rotulo: "Alinhamento", frase: "alinhamento e balanceamento" },
  { chave: "ar", rotulo: "Ar-condicionado", frase: "ar-condicionado" },
  { chave: "farol", rotulo: "Faróis e retrovisores", frase: "farol, lanterna ou retrovisor" },
  { chave: "pneus", rotulo: "Pneus", frase: "pneus" },
  { chave: "checkup", rotulo: "Check-up grátis", frase: "check-up gratuito", checkup: true },
];

// ── Máquina de vidro: o que está acontecendo com o vidro ────────────────────
export const SINTOMAS_VIDRO = [
  { id: "nao-sobe", rotulo: "Não sobe", frase: "não sobe" },
  { id: "nao-desce", rotulo: "Não desce", frase: "não desce" },
  { id: "trava", rotulo: "Trava no meio", frase: "sobe devagar ou trava no meio" },
  { id: "caiu", rotulo: "Desceu sozinho", frase: "desceu sozinho e não volta" },
  { id: "barulho", rotulo: "Faz barulho", frase: "faz barulho ou fica torto" },
];

// ── Garantia e pagamento (site atual da loja) ───────────────────────────────
export const GARANTIA = {
  // Ex.: "90 dias". Ainda não informado pela loja.
  prazo: null as string | null,
};
export const PAGAMENTO = {
  texto: "Pix, cartão de débito ou crédito em até 10x sem juros.",
  pendente: "10x sem juros vale também para as ofertas?" as string | null,
};

// ── Fachada (topo da página) ────────────────────────────────────────────────
// Imagem enviada pela Lagos em 01/12/2026 (marca d'água removida). Decisão do
// time: usar inteira. Atenção: as placas mostram telefones que não são o da loja.
export const FOTO_FACHADA = {
  src: "/img/fachada.jpg",
  largura: 2400,
  altura: 1146,
  alt: "Fachada da Santo Amaro, com o letreiro e o estacionamento na frente",
};

// ── Fotos reais da loja ─────────────────────────────────────────────────────
// Só foto real: nada de banco de imagem ou arte de IA. Colocar o arquivo em
// public/img/ e acrescentar aqui.
export const FOTOS_LOJA = [
  {
    src: "/img/loja-balcao.jpg",
    largura: 960,
    altura: 540,
    alt: "Balcão de atendimento da Santo Amaro com a oficina ao fundo",
    legenda: "Balcão de atendimento, com a oficina ao fundo.",
    pendente: "A foto do balcão é do site atual: a loja ainda está assim?" as string | null,
  },
];
// Aparecem só na revisão, como espaço reservado.
export const FOTOS_FALTANDO = ["Sala de espera", "Estacionamento", "Conserto de máquina de vidro"];

// ── Avaliações de clientes ──────────────────────────────────────────────────
// Textos copiados da ficha do Google em 01/12/2026, SEM EDITAR (inclusive os
// pequenos erros de digitação). Nome abreviado: primeiro nome e inicial.
// Mostra foto de perfil, estrelas e mês da avaliação, como no Google (sem link para a ficha).
// A primeira com foto vira o destaque da seção.
export type Avaliacao = {
  nome: string;
  texto: string;
  estrelas: number;
  data: string;
  avatar?: string;
  foto?: { src: string; largura: number; altura: number; alt: string };
};
export const AVALIACOES: Avaliacao[] = [
  {
    nome: "Edna P.",
    estrelas: 5,
    data: "nov. de 2026",
    avatar: "/img/cliente-edna.jpg",
    texto:
      "Atendimento de excelência, serviço de primeira, muito bem feito na troca de pneu e reparo da roda. Sobre preço não sei dizer , foi feito pelo seguro.Parabéns pra equipe",
    foto: {
      src: "/img/avaliacao-roda.jpg",
      largura: 900,
      altura: 675,
      alt: "Roda reparada e pneu novo, foto enviada pela cliente junto com a avaliação",
    },
  },
  {
    nome: "Juliana A.",
    estrelas: 5,
    data: "nov. de 2026",
    avatar: "/img/cliente-juliana.jpg",
    texto:
      "Posso afirmar que tive uma ótima experiência com a Oficina Santo Amaro! Desde o primeiro contato, fui muito bem atendida. Destaco especialmente a agilidade no atendimento, a rapidez nos retornos e a eficiência na prestação dos serviços. É muito bom encontrar uma oficina que transmite confiança, comprometimento e respeito pelo cliente. Recomendo de olhos fechados!",
  },
  {
    nome: "Junior",
    estrelas: 5,
    data: "nov. de 2026",
    texto: "Pessoal compromissado, serviço nota 10, super recomendo de olhos fechados, qualidade nos serviços e ótimo atendimento.",
  },
  { nome: "Marlon B.", estrelas: 5, data: "nov. de 2026", avatar: "/img/cliente-marlon.jpg", texto: "Rápidos e eficientes" },
  { nome: "Guilherme V.", estrelas: 5, data: "nov. de 2026", avatar: "/img/cliente-guilherme.jpg", texto: "Muito bom o atendimento" },
];

// ── Rodapé ──────────────────────────────────────────────────────────────────
// Ex.: "00.000.000/0001-00 · Razão Social Ltda". Opcional.
export const CNPJ: string | null = null;

// ── Perguntas frequentes ────────────────────────────────────────────────────
export const FAQ: { pergunta: string; resposta: string; pendente?: string }[] = [
  {
    pergunta: "Precisa agendar?",
    resposta:
      "Não. Atendemos por ordem de chegada, de segunda a sexta, das 8h às 18h. Para alguns serviços, e para o check-up gratuito, é melhor combinar o horário pelo WhatsApp.",
  },
  {
    pergunta: "Quanto tempo leva o conserto da máquina de vidro?",
    resposta:
      "Depende do carro e da peça. Mande a placa e o modelo pelo WhatsApp que a equipe informa o prazo junto com o orçamento.",
  },
  {
    pergunta: "Vocês atendem pelo seguro?",
    resposta:
      "A Santo Amaro é cadastrada em seguradoras. Mande no WhatsApp o nome da sua seguradora e a placa do carro que a equipe confirma se atende o seu caso.",
    pendente: "Resposta sobre atender pelo seguro",
  },
  {
    pergunta: "Quais carros vocês atendem?",
    resposta:
      "Carros nacionais e importados de todas as marcas, incluindo SUVs, picapes, utilitários e vans. Não atendemos motos nem caminhões.",
  },
  {
    pergunta: "Quais as formas de pagamento?",
    resposta: "Pix, cartão de débito e cartão de crédito, em até 10x sem juros.",
  },
  {
    pergunta: "Os serviços têm garantia?",
    resposta: "Sim, todos os serviços têm garantia.",
    pendente: "Prazo da garantia",
  },
  {
    pergunta: "Tem onde estacionar?",
    resposta: "Sim. São 20 vagas na frente da loja.",
  },
  {
    pergunta: "Abrem aos sábados?",
    resposta:
      "A loja abre de segunda a sexta, das 8h às 18h. Pode mandar sua mensagem no WhatsApp a qualquer hora: a equipe responde no horário de atendimento.",
  },
];

// ── Pendências (lista do painel de revisão) ─────────────────────────────────
// Montada a partir dos campos acima: quando um campo é preenchido, o item sai
// da lista sozinho.
export function pendencias(): string[] {
  return [
    !NUMERO_CONFIRMADO && `Número oficial do WhatsApp da loja (hoje: ${TELEFONE_DISPLAY}, do site atual)`,
    BLOCOS.ofertas && !OFERTAS.validoAte && "Data final das ofertas de fim de ano (pergunta 11)",
    ...(BLOCOS.ofertas ? OFERTAS.itens.map((o) => o.pendente) : []),
    BLOCOS.checkup && CHECKUP.pendente,
    !GARANTIA.prazo && "Prazo da garantia",
    PAGAMENTO.pendente,
    FAQ.find((f) => f.pergunta.includes("seguro"))?.pendente,
    ...FOTOS_LOJA.map((f) => f.pendente),
    FOTOS_FALTANDO.length > 0 && `Fotos reais: ${FOTOS_FALTANDO.join(", ").toLowerCase()}`,
    AVALIACOES.length === 0 && "3 avaliações reais da ficha do Google (a seção só aparece com elas)",
    !CNPJ && "CNPJ e razão social para o rodapé (opcional)",
  ].filter((item): item is string => Boolean(item));
}
