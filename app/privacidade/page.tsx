import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { EMAIL, ENDERECO_LINHA, NOME, NOME_COMPLETO, TELEFONE_DISPLAY } from "../lib/contact";

export const metadata: Metadata = {
  title: `Política de privacidade | ${NOME}`,
  alternates: { canonical: "/privacidade" },
  robots: { index: false, follow: true },
};

export default function Privacidade() {
  return (
    <div className="min-h-screen bg-surface">
      <header className="border-b border-border bg-white">
        <div className="mx-auto max-w-3xl px-5 py-4">
          <Link href="/" aria-label={`${NOME_COMPLETO}, voltar para o site`}>
            <Image src="/img/logo-santo-amaro.png" alt={NOME_COMPLETO} width={440} height={89} className="h-10 w-auto" />
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-5 py-12 text-[1.0625rem] leading-relaxed text-muted [&_h2]:mb-2 [&_h2]:mt-9 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-ink [&_p]:mb-3 sm:[&_p]:text-justify sm:[&_p]:hyphens-auto">
        <h1 className="text-4xl font-extrabold text-ink">Política de privacidade</h1>
        <p className="mt-2">Atualizada em 1º de dezembro de 2026.</p>

        <h2>Quem somos</h2>
        <p>
          {NOME_COMPLETO}, {ENDERECO_LINHA}. Contato:{" "}
          <a className="text-azul underline" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>{" "}
          e {TELEFONE_DISPLAY}.
        </p>

        <h2>Que dados este site coleta</h2>
        <p>
          Este site não tem formulário de cadastro e não guarda nome, telefone, placa ou e-mail. Quando você toca em um botão de
          WhatsApp, a mensagem é montada no seu próprio aparelho e a conversa acontece no WhatsApp. As informações que você enviar
          ali são usadas só para responder ao seu pedido e fazer o orçamento.
        </p>

        <h2>Cookies e medição de visitas</h2>
        <p>
          Usamos ferramentas de medição para saber quantas pessoas visitam o site, de onde vieram (por exemplo, de um anúncio no
          Google) e quais botões são usados: Google Tag Manager, Google Analytics e Google Ads (Google) e Microsoft Clarity
          (Microsoft). Elas podem gravar cookies no seu navegador.
        </p>
        <p>
          Não vendemos nem compartilhamos dados com outras empresas para fins de propaganda. Você pode apagar ou bloquear cookies
          nas configurações do navegador a qualquer momento, e o site continua funcionando.
        </p>

        <h2>Seus direitos</h2>
        <p>
          Pela Lei Geral de Proteção de Dados (Lei 13.709/2018), você pode pedir acesso, correção ou exclusão dos seus dados
          pessoais que estejam com a loja. Basta escrever para{" "}
          <a className="text-azul underline" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
          .
        </p>

        <Link href="/" className="mt-8 inline-block font-bold text-azul underline">
          Voltar para o site
        </Link>
      </main>
    </div>
  );
}
