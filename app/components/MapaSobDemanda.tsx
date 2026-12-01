"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";
import { ENDERECO, MAPA_EMBED, NOME } from "@/app/lib/contact";
import { track } from "@/app/lib/tracking";

/** O mapa do Google só carrega quando a pessoa toca (economiza dados e deixa a página rápida). */
export function MapaSobDemanda() {
  const [aberto, setAberto] = useState(false);

  return (
    <div className="relative min-h-[300px] overflow-hidden rounded-[24px] border border-border bg-white lg:min-h-full">
      {aberto ? (
        <iframe
          src={MAPA_EMBED}
          title={`Mapa: ${NOME}, ${ENDERECO.rua}, ${ENDERECO.cidade}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 h-full w-full border-0"
        />
      ) : (
        <button
          type="button"
          onClick={() => {
            setAberto(true);
            track("clique_mapa", { destino: "mapa_na_pagina" });
          }}
          aria-label="Carregar o mapa do Google com a localização da loja"
          className="group absolute inset-0 grid place-items-center content-center gap-3 p-6 text-center [background-image:radial-gradient(var(--color-border)_1px,transparent_1px)] [background-size:18px_18px]"
        >
          <span className="grid h-12 w-12 place-items-center rounded-full bg-ink text-white transition group-hover:scale-105">
            <MapPin className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="text-sm font-semibold text-ink">Ver no mapa</span>
        </button>
      )}
    </div>
  );
}
