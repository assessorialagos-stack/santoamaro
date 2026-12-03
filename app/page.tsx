import { EMAIL, ENDERECO, NOME_COMPLETO, SITE_URL } from "./lib/contact";
import { Cabecalho } from "./components/Cabecalho";
import { Topo } from "./components/Topo";
import { ComoFunciona } from "./components/ComoFunciona";
import { MaquinaDeVidro } from "./components/MaquinaDeVidro";
import { Promocoes } from "./components/Promocoes";
import { Mecanica } from "./components/Mecanica";
import { Loja } from "./components/Loja";
import { Avaliacoes } from "./components/Avaliacoes";
import { OndeFica } from "./components/OndeFica";
import { MonteOrcamento } from "./components/MonteOrcamento";
import { Rodape } from "./components/Rodape";
import { BarraContato } from "./components/BarraContato";

// Dados estruturados para o Google (negócio local). Só fatos confirmados.
const dadosEstruturados = {
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  name: NOME_COMPLETO,
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/img/logo-santo-amaro.png`,
  image: `${SITE_URL}/opengraph-image.jpg`,
  telephone: "+55-41-3334-3060",
  email: EMAIL,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${ENDERECO.rua}, ${ENDERECO.bairro}`,
    addressLocality: ENDERECO.cidade,
    addressRegion: ENDERECO.uf,
    addressCountry: "BR",
  },
  areaServed: ["Curitiba", "Região Metropolitana de Curitiba"],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "18:00",
    },
  ],
  paymentAccepted: "Pix, cartão de débito, cartão de crédito",
};

// Ordem das seções = slide 10 da pré-estratégia (garantia e pagamento entram no quadro da loja).
export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dadosEstruturados) }} />
      <Cabecalho />
      <main className="max-sm:text-center">
        <Topo />
        <ComoFunciona />
        <MaquinaDeVidro />
        <Promocoes />
        <Mecanica />
        <Loja />
        <Avaliacoes />
        <OndeFica />
        <MonteOrcamento />
      </main>
      <Rodape />
      <BarraContato />
    </>
  );
}
