"use client";

import { useId, useState } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/app/lib/cn";
import { MENSAGENS, whatsappLink } from "@/app/lib/contact";
import { SINTOMAS_VIDRO } from "@/app/lib/conteudo";
import { botao } from "./ui/Botoes";
import { WhatsAppIcon } from "./ui/Icones";

/** "O que está acontecendo com o vidro?": o sintoma escolhido entra na mensagem. */
export function SintomasVidro() {
  const id = useId();
  const [sintoma, setSintoma] = useState<string | null>(null);
  const escolhido = SINTOMAS_VIDRO.find((s) => s.id === sintoma);

  const mensagem = escolhido
    ? `Olá! Vim pelo site e quero um orçamento de máquina de vidro elétrico. O vidro ${escolhido.frase}. Meu carro é: `
    : MENSAGENS.vidro;

  return (
    <div className="mt-8">
      <fieldset>
        <legend className="text-sm max-sm:w-full font-medium text-foreground">O que está acontecendo com o vidro?</legend>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {SINTOMAS_VIDRO.map((s) => {
            const ativo = sintoma === s.id;
            return (
              <label
                key={s.id}
                className={cn(
                  "flex cursor-pointer select-none items-center max-sm:justify-center rounded-xl border bg-white px-4 py-3 text-sm transition",
                  "has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-azul",
                  ativo ? "border-ink font-semibold text-ink ring-1 ring-ink" : "border-border text-foreground hover:border-border-strong"
                )}
              >
                <input
                  type="radio"
                  name={`${id}-sintoma`}
                  value={s.id}
                  checked={ativo}
                  onChange={() => setSintoma(s.id)}
                  className="sr-only"
                />
                {s.rotulo}
              </label>
            );
          })}
        </div>
      </fieldset>
      <a
        href={whatsappLink(mensagem)}
        target="_blank"
        rel="noopener noreferrer"
        data-wa="vidro"
        data-posicao="maquina_de_vidro"
        className={botao("primario", "group mt-5 w-full sm:w-auto")}
      >
        <WhatsAppIcon size={18} />
        Orçar máquina de vidro
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
      </a>
    </div>
  );
}
