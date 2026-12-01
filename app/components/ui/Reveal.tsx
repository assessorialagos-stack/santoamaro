"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * Revela o conteúdo ao entrar na tela: fade + leve deslize para cima.
 * Não usar no topo da página (atrasaria o primeiro conteúdo visível).
 *
 * Importante: o mesmo motion.div é renderizado no servidor e no navegador.
 * Com "reduzir movimento" ligado no aparelho, o conteúdo aparece na hora, sem
 * animação. (Trocar por uma <div> comum nesse caso deixaria o conteúdo
 * invisível, porque o HTML do servidor já vem com opacity 0.)
 */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduzir = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={reduzir ? { duration: 0 } : { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
