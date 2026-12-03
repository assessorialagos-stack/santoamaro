"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { cn } from "@/app/lib/cn";

export type Pergunta = { pergunta: string; resposta: string; pendente?: React.ReactNode };

export function Perguntas({ itens }: { itens: Pergunta[] }) {
  const [aberta, setAberta] = useState<number | null>(null);

  return (
    <div className="border-t border-border">
      {itens.map((item, i) => {
        const ativa = aberta === i;
        const idResposta = `resposta-${i}`;
        return (
          <div key={item.pergunta} className="border-b border-border">
            <h3 className="font-sans text-base tracking-normal">
              <button
                type="button"
                onClick={() => setAberta(ativa ? null : i)}
                aria-expanded={ativa}
                aria-controls={idResposta}
                className="flex w-full items-center justify-between gap-6 py-4 text-left text-[0.95rem] font-medium text-ink"
              >
                <span className="flex-1 max-sm:text-center">{item.pergunta}</span>
                <Plus className={cn("h-4 w-4 shrink-0 text-muted transition-transform duration-300", ativa && "rotate-45")} aria-hidden="true" />
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {ativa && (
                <motion.div
                  id={idResposta}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <p className="texto-justificado max-w-2xl pb-6 text-[0.875rem] leading-relaxed text-muted">
                    {item.resposta}
                    {item.pendente}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
