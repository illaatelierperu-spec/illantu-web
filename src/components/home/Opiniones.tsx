import { Star } from "lucide-react";
import { Locale, t } from "@/lib/i18n";

const AVATAR_COLORS = ["bg-cuero-600", "bg-oliva-600", "bg-cuero-400", "bg-oliva-400", "bg-tinta"];

function getInitials(nombre: string) {
  return nombre
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

/**
 * Contenido de EJEMPLO para maquetar la sección, con avatares ilustrativos
 * (iniciales, no fotos reales) para no atribuir fotos a personas reales.
 * Reemplazar por opiniones reales de clientes antes de publicar
 * (ver instrucciones en la Parte 3). Traducir también aquí si cambias el texto en español.
 */
export default function Opiniones({ locale = "es" }: { locale?: Locale }) {
  const c = t(locale).opiniones;

  return (
    <section className="py-24 md:py-32">
      <div className="container-content">
        <p className="mb-6 font-mono text-xs uppercase tracking-wideish text-cuero-600">
          {c.eyebrow}
        </p>
        <h2 className="max-w-lg font-display text-4xl leading-tight text-tinta md:text-5xl">
          {c.title}
        </h2>

        <div className="mt-16 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {c.items.map((op, i) => (
            <figure key={op.nombre} className="border-t border-linea pt-6">
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full text-sm text-hueso ${
                    AVATAR_COLORS[i % AVATAR_COLORS.length]
                  }`}
                >
                  {getInitials(op.nombre)}
                </div>
                <div>
                  <figcaption className="text-sm text-tinta">{op.nombre}</figcaption>
                  <p className="text-xs text-tinta/50">
                    {op.pais} {op.lugar}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex gap-1 text-cuero-600">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} size={14} fill="currentColor" strokeWidth={0} />
                ))}
              </div>
              <blockquote className="mt-3 text-base leading-relaxed text-tinta/80">
                “{op.texto}”
              </blockquote>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
