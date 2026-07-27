import { Locale, t } from "@/lib/i18n";

export default function ProcesoArtesanal({ locale = "es" }: { locale?: Locale }) {
  const c = t(locale).proceso;

  return (
    <section className="py-24 md:py-32">
      <div className="container-content">
        <p className="mb-6 font-mono text-xs uppercase tracking-wideish text-oliva-600">
          {c.eyebrow}
        </p>
        <h2 className="max-w-lg font-display text-4xl leading-tight text-tinta md:text-5xl">
          {c.title}
        </h2>

        <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-4">
          {c.pasos.map((paso) => (
            <div key={paso.title}>
              <p className="font-mono text-xs uppercase tracking-wideish text-cuero-600">
                {paso.n}
              </p>
              <h3 className="mt-3 font-display text-2xl text-tinta">{paso.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-tinta/65">{paso.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
