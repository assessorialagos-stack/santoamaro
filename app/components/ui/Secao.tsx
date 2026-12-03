import { cn } from "@/app/lib/cn";

/** Rótulo pequeno acima do título (mesmo estilo do site da Lagos). */
export function Rotulo({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-3 py-1 text-xs font-medium text-muted",
        className
      )}
    >
      {children}
    </p>
  );
}

/** Rótulo + título + texto de apoio de cada seção. */
export function Cabeca({
  rotulo,
  titulo,
  texto,
  id,
  className,
}: {
  rotulo: React.ReactNode;
  titulo: React.ReactNode;
  texto?: React.ReactNode;
  id?: string;
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <Rotulo>{rotulo}</Rotulo>
      <h2 id={id} className="mt-4 text-[clamp(1.9rem,5.2vw,2.9rem)] font-bold leading-[1.05] text-ink">
        {titulo}
      </h2>
      {texto && <div className="texto-justificado mt-4 text-[1.0625rem] leading-relaxed text-muted">{texto}</div>}
    </div>
  );
}
