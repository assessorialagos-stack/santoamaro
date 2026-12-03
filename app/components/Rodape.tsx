import Image from "next/image";
import Link from "next/link";
import { EMAIL, ENDERECO, HORARIO, NOME_COMPLETO, TELEFONE_DISPLAY, TELEFONE_HREF } from "@/app/lib/contact";
import { CNPJ } from "@/app/lib/conteudo";
import { WhatsAppLink } from "./ui/Botoes";

export function Rodape() {
  return (
    <footer className="max-sm:text-center pb-28 pt-14 text-sm text-muted lg:pb-14">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[1.3fr_1fr_1fr] md:px-8">
        <div>
          <Image src="/img/logo-santo-amaro.png" alt={NOME_COMPLETO} width={440} height={89} className="h-8 w-auto max-sm:mx-auto" />
          <p className="mt-4 max-w-xs max-sm:mx-auto leading-relaxed">Vidro, mecânica e acessórios no {ENDERECO.bairro}, em {ENDERECO.cidade}.</p>
        </div>
        <div className="leading-relaxed">
          <p className="mb-2 font-medium text-ink">Endereço</p>
          <p>
            {ENDERECO.rua}
            <br />
            {ENDERECO.bairro}, {ENDERECO.cidade}, {ENDERECO.uf}
          </p>
          <p className="mt-2">{HORARIO.longo}</p>
        </div>
        <div>
          <p className="mb-2 font-medium text-ink">Contato</p>
          <ul className="space-y-1.5">
            <li>
              <a href={TELEFONE_HREF} data-posicao="rodape" className="transition hover:text-ink">
                {TELEFONE_DISPLAY}
              </a>
            </li>
            <li>
              <WhatsAppLink posicao="rodape" className="transition hover:text-ink">
                WhatsApp
              </WhatsAppLink>
            </li>
            <li>
              <a href={`mailto:${EMAIL}`} className="transition hover:text-ink">
                {EMAIL}
              </a>
            </li>
          </ul>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2 border-t max-sm:justify-center border-border pt-6 text-xs md:col-span-3">
          <span>
            © {new Date().getFullYear()} {NOME_COMPLETO}
          </span>
          {CNPJ && <span>CNPJ {CNPJ}</span>}
          <Link href="/privacidade" className="transition hover:text-ink">
            Política de privacidade
          </Link>
        </div>
      </div>
    </footer>
  );
}
