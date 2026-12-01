# Site Santo Amaro (stamaro.com.br)

Landing page única da Santo Amaro Auto Serviços, feita pela Lagos. Substitui o site atual (só o domínio fica) e é a URL final das campanhas do Google Ads.

Mesma base dos sites da Lagos: **Next.js 16 + React 19 + Tailwind CSS 4 + TypeScript**, com framer-motion e lucide-react, publicada na **Vercel** a partir do **GitHub**.

Situação em 01/12/2026: pronta em **versão de revisão**. Para ir ao ar até 04/12 faltam a aprovação do Davison no grupo e as pendências abaixo. Nada vai ao ar sem aprovação do cliente (decisão de 13/11).

## Rodar no computador

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # confere se compila, como a Vercel faz
```

## Onde mexer

| O que | Arquivo |
|---|---|
| Número do WhatsApp, telefone, endereço, horário, mensagens prontas | `app/lib/contact.ts` |
| Ofertas, check-up, serviços, perguntas, garantia, fotos, avaliações, CNPJ | `app/lib/conteudo.ts` |
| Ligar e desligar blocos (ofertas, check-up, "veja a peça trocada") | `app/lib/site.ts` |
| Cores e animações | `app/globals.css` |
| Cada seção da página | `app/components/` (a ordem está em `app/page.tsx`) |
| Fotos | `public/img/` |

Regra do conteúdo: campo com `null` em `conteudo.ts` é informação que a loja ainda não confirmou. Na versão publicada ele não aparece; na revisão vira uma marquinha "a confirmar" e entra na lista do topo. Preencher o campo tira o item da lista sozinho.

## Revisão e produção

- **Revisão**: mostra uma faixa fina no topo com a lista do que falta a loja confirmar e uma marquinha "a confirmar" ao lado de cada informação pendente. Fica fora do Google.
- **Produção**: esconde tudo isso.

Sem configurar nada: o deploy de **produção** da Vercel sai em produção, e os deploys de **preview** (links de teste de cada branch) saem em revisão. O link de preview é o que se manda ao Davison para aprovar: as marcas amarelas mostram o que falta ele responder. Para forçar um modo, usar a variável `NEXT_PUBLIC_MODO` (ver `.env.example`).

## Pendências antes de publicar

| # | O que falta | Onde preencher | De onde vem |
|---|---|---|---|
| 1 | **Número oficial do WhatsApp.** Está (41) 3334-3060, que é o do site atual. Em 24/11 o Davison passou o número da loja para os anúncios, mas ele não ficou registrado no dossiê | `contact.ts` | Grupo, 24/11 |
| 2 | Data final das ofertas de fim de ano | `OFERTAS.validoAte` | Pergunta 11. Em 30/11 o Davison manteve a campanha com os mesmos valores, sem o nome Black Friday |
| 3 | Óleos incluídos nos R$ 229,90 e carros fora | `OFERTAS.itens` | Pergunta 1 |
| 4 | Filtro do ar para qualquer modelo, método e tempo | `OFERTAS.itens` | Pergunta 2 |
| 5 | Alinhamento: SUV e picape, quatro rodas | `OFERTAS.itens` | Pergunta 3 |
| 6 | Check-up: se continua em dezembro, itens, vagas por dia | `CHECKUP` e `BLOCOS.checkup` | Perguntas 4 e 5 |
| 7 | Prazo da garantia | `GARANTIA.prazo` | Davison |
| 8 | 10x sem juros vale também para as ofertas | `PAGAMENTO` | Davison |
| 9 | Resposta sobre atender pelo seguro | `FAQ` | Davison |
| 10 | A foto do balcão é do site atual: a loja ainda está assim? | `FOTOS_LOJA` | Davison |
| 11 | Fotos reais: fachada, sala de espera, estacionamento, conserto de máquina de vidro | `public/img/` e `FOTOS_LOJA` | Pedidas na pré-estratégia |
| 13 | CNPJ e razão social (opcional) | `CNPJ` | Davison |
| 14 | Login do Registro.br para apontar o domínio | Publicação | Pergunta 10 |

Quando uma resposta mudar o texto (por exemplo, a resposta do seguro), apagar também o campo `pendente` daquele item.

## O que a página afirma e de onde veio

Cliente em início de relação: só entrou o que tem fonte.

| Afirmação | Fonte |
|---|---|
| 27 anos no mesmo endereço, no Rebouças | Reunião de 12/11 e pré-estratégia |
| Segunda a sexta, das 8h às 18h; sem agendamento, por ordem de chegada | Formulário e site atual |
| Orçamento sem compromisso | Formulário (provas de confiança) |
| Garantia em todos os serviços; Pix, débito e crédito em até 10x sem juros | Site atual |
| 20 vagas na frente; sala de espera climatizada, com Wi-Fi e TV | Pré-estratégia e site atual |
| Referência em máquina de vidro em Curitiba; atende a Região Metropolitana | Pré-estratégia e Nota Interna |
| Cadastrada em seguradoras | Pré-estratégia, seção 1 |
| Nacionais e importados, SUVs, picapes, utilitários e vans; não atende motos nem caminhões | Formulário e site atual |
| Faróis, lanternas, retrovisores e acessórios, com instalação e reparo | Site atual |
| Preços das ofertas e alinhamento 3D | Ofertas enviadas pelo Davison em 17/11 |

Ficou de fora de propósito: para-brisa e película (Carglass e Autoglass são parceiras que indicam clientes), motor, o nome Black Friday, "você vê a peça trocada" e "orçamento por escrito" (não confirmados), links do Instagram e do Facebook (perfil clonado e página sem acesso), a imagem "Gemini-fachada" do site atual (gerada por IA) e qualquer prazo de serviço.

## O que não repetir (site atual e concorrentes)

Referências negativas passadas pela Lagos: o site atual (stamaro.com.br), o Auto Vidros Cajuru e a Especializada Veiga.

- **Tempo de casa como manchete.** Cajuru e Veiga abrem com "40 anos". A Veiga fica no Rebouças (R. Rockefeller, 553), vizinha direta, então "27 anos" no topo perde a comparação. O topo abre com o diferencial: vidro e mecânica no mesmo lugar, sem agendar. Os 27 anos ficam como prova de apoio.
- **Formulário longo com captcha e "retornaremos para agendar"** (Cajuru). Aqui não tem formulário: tudo vai direto ao WhatsApp, e o "Monte seu orçamento" não tem campo obrigatório.
- **Visual de faixa amarela com título condensado em caixa alta** (Veiga). Aqui o fundo é claro, os títulos em caixa normal e o amarelo aparece só como marca-texto.
- **Carrossel, blog, "Política de qualidade", história da empresa, missão e valores.** Nada disso entra.
- **Prêmio ou ranking sem fonte** ("eleita entre as 5 melhores", estrelas de enfeite) e frases como "altíssima qualidade" ou "equipe altamente qualificada". Só fato com fonte.
- **Seção de depoimentos vazia** (Cajuru). Aqui a seção some enquanto não houver avaliação real.
- **Texto de template esquecido** ("READ MORE", "INDUSTRY", "Search keyword" na Veiga) e links repetidos ("Saiba mais sobre Polimento" em todos os cards da Cajuru). Cada botão daqui tem destino e mensagem próprios.
- **Site pesado com várias tags coladas no código** (Veiga carrega UA, GA4 e duas contas de Google Ads direto). Aqui a página é estática e as tags entram só pelo GTM.
- **Do site atual:** imagem gerada por IA, lista de serviços sem descrição, link de telefone vazio, botão do Telegram da hospedagem, links para Instagram e Facebook perdidos.

Atenção comercial: a Cajuru abre aos sábados até 13h e vende e instala máquina de vidro, o serviço principal desta conta. A resposta sobre sábado no FAQ é honesta de propósito.

## URLs finais dos anúncios

Usar `?servico=`. Funciona junto com a marcação automática do Google Ads. A página rola até a seção, o "Monte sua mensagem" do fim da página já vem com o serviço escolhido e o botão fixo de WhatsApp usa a mensagem daquele serviço.

| Campanha e grupo | URL final |
|---|---|
| Máquina de vidro | `https://www.stamaro.com.br/?servico=maquina-de-vidro` |
| Promoções: óleo | `https://www.stamaro.com.br/?servico=oferta-oleo` |
| Promoções: ar-condicionado | `https://www.stamaro.com.br/?servico=oferta-ar` |
| Promoções: alinhamento | `https://www.stamaro.com.br/?servico=oferta-alinhamento` |
| Check-up gratuito | `https://www.stamaro.com.br/?servico=checkup` |
| Mecânica | `?servico=revisao`, `?servico=freios`, `?servico=suspensao` |
| Genérico | `https://www.stamaro.com.br/` |

Outros valores aceitos: `oleo`, `alinhamento`, `ar-condicionado`, `pneus`, `vidros-e-acessorios`, `ofertas`, `mecanica`.

## Rastreamento (padrão Lagos, trilho B)

O site não tem nenhuma tag no código. Tudo entra pelo **GTM**: cadastrar `NEXT_PUBLIC_GTM_ID` na Vercel. Sem a variável, nada carrega.

| Destino | Eventos | Fonte |
|---|---|---|
| GA4 | page_view, `clique_whatsapp`, `clique_ligacao`, `clique_mapa` | GTM |
| Google Ads | Conversões de `clique_whatsapp` e `clique_ligacao`, mais o vinculador de conversões | GTM |
| Microsoft Clarity | Tag do Clarity | GTM |

| Evento no dataLayer | Parâmetros |
|---|---|
| `clique_whatsapp` | `servico`, `posicao` (cabecalho, topo, maquina_de_vidro, checkup, ofertas, mecanica, onde_fica, monte_orcamento, barra_fixa, botao_flutuante, rodape), `servico_chegada` |
| `clique_ligacao` | `posicao`, `servico_chegada` |
| `clique_mapa` | `destino` (como_chegar, mapa_na_pagina) |

O texto digitado no "Monte sua mensagem" (carro e placa) vai só para a mensagem do WhatsApp; nunca para o rastreamento. Cada botão abre o WhatsApp com uma frase própria ("Vim pelo site e quero..."), diferente das mensagens dos anúncios que hoje vão direto ao WhatsApp.

Conferir antes de configurar:

- O site atual carrega a tag do Google Ads `AW-17050505115` direto no código. Confirmar se é a conta que a Lagos administra e criar as conversões dela pelo GTM.
- Origem do lead no CRM continua em aberto: Bolten ou planilha do sistema da loja (Nota Interna, decisão 4).
- Search Console como propriedade de domínio (DNS no Registro.br) e envio de `/sitemap.xml`.
- Teste valendo: navegador comum, sem login, olhando o Tempo real do GA4 e a Visualização do GTM.

## Publicação (GitHub + Vercel)

1. Criar o repositório no GitHub (organização da Lagos) e subir esta pasta. `node_modules`, `.next` e `.env*` já estão no `.gitignore`.
2. Na Vercel, importar o repositório (o Next.js é detectado sozinho) e cadastrar `NEXT_PUBLIC_GTM_ID`.
3. Mandar ao Davison o link de preview (sai em modo revisão) e esperar a aprovação no grupo.
4. Em Settings > Domains, adicionar `www.stamaro.com.br` como principal e `stamaro.com.br` redirecionando para ele. Configurar o DNS no Registro.br como a Vercel indicar.
5. **Antes de mexer no DNS, conferir onde está o e-mail `gerencia@stamaro.com.br`.** O site atual está num construtor da Sideral Host; se o e-mail estiver no mesmo plano, os registros MX precisam continuar apontando para ele, senão a loja fica sem e-mail.
6. Depois de publicar: testar no celular cada botão de WhatsApp e de ligação, rodar o PageSpeed Insights e trocar a URL final dos anúncios.

A URL antiga `/aviso-legal` redireciona para `/privacidade` (em `next.config.ts`).

## Decisões de 01/12/2026 (tarde)

- **Título do topo:** "Seu carro resolvido hoje: vidro, acessórios e mecânica.", escolhido pelo time. O "hoje" promete serviço no mesmo dia: confirmar com a loja que isso vale para a maioria dos serviços.
- **Foto do topo:** fachada enviada pela Lagos, usada inteira por decisão do time, com a marca d'água do Gemini removida. Atenção: a imagem tem sinais de edição por IA, e as placas mostram telefones que não são o da loja (3334-3160, 3326-3470 e 2307-3662). O Davison pode estranhar na aprovação; se pedir, trocar por uma foto real tirada com o celular. A foto do balcão foi para a seção da loja.

- **Avaliações:** 5 avaliações reais copiadas da ficha do Google em 01/12/2026, com o texto sem edição e o nome abreviado. Por decisão do time, sem estrelas, nota ou link para o Google. A foto da roda é a que a cliente anexou à própria avaliação. Ficaram de fora: uma com crítica no meio, uma toda em caixa alta, uma de outra empresa com texto cortado, uma sem texto e a de 1 estrela. O Google só mostra 5 avaliações por ordenação para quem não está logado; para escolher entre todas, abrir a ficha logado.

## Visual

Mesma linha dos sites da Lagos: fundo claro, muito espaço, títulos em Inter Tight, botões em azul-marinho quase preto (a tinta do logo) e o amarelo do logo só como marca-texto. Serviços e ofertas aparecem em lista, como uma tabela de preços de oficina, em vez de cards com ícone. Única ilustração: a porta com o vidro subindo e descendo, desenhada em traço (sem banco de imagem nem IA).
