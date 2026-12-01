// ── Modo da página ──────────────────────────────────────────────────────────
// "revisao": mostra as marcas amarelas "A confirmar", o aviso no topo e os
//            espaços de foto vazios. É o que o Davison vê para aprovar.
// "producao": esconde tudo isso.
//
// Sem configurar nada: na Vercel, o deploy de PRODUÇÃO sai em "producao" e os
// deploys de PREVIEW (links de teste) saem em "revisao". No computador, "revisao".
// Para forçar, criar a variável NEXT_PUBLIC_MODO na Vercel ou no .env.local.
const modoForcado = process.env.NEXT_PUBLIC_MODO;

export const MODO: "revisao" | "producao" =
  modoForcado === "revisao" || modoForcado === "producao"
    ? modoForcado
    : process.env.NEXT_PUBLIC_VERCEL_ENV === "production"
      ? "producao"
      : "revisao";

export const REVISAO = MODO === "revisao";

// ── Blocos que podem ser ligados e desligados ───────────────────────────────
export const BLOCOS = {
  // Ofertas de fim de ano. Em 30/11 o Davison manteve a campanha com os mesmos
  // valores, sem o nome Black Friday. Desligar quando as ofertas acabarem.
  ofertas: true,
  // Check-up gratuito. Só manter se a loja seguir com ele em dezembro.
  checkup: true,
  // Passo 4 do "Como funciona" (você vê a peça trocada). Só ligar se o balcão
  // já faz isso sempre.
  pecaTrocada: false,
};
