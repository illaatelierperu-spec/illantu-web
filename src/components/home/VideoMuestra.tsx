import { Locale } from "@/lib/i18n";

const TEXT = {
  es: {
    eyebrow: "En video",
    title: "Así se ven nuestras piezas, de verdad.",
    subtitle:
      "Un vistazo breve y sin filtros a las piezas terminadas, tal como salen de nuestro taller.",
  },
  en: {
    eyebrow: "On video",
    title: "This is what our pieces really look like.",
    subtitle:
      "A short, unfiltered look at the finished pieces, just as they come out of our workshop.",
  },
};

export default function VideoMuestra({ locale = "es" }: { locale?: Locale }) {
  const c = TEXT[locale];

  return (
    <section className="py-24 md:py-32">
      <div className="container-content">
        <p className="mb-6 font-mono text-xs uppercase tracking-wideish text-cuero-600">
          {c.eyebrow}
        </p>
        <h2 className="max-w-lg font-display text-4xl leading-tight text-tinta md:text-5xl">
          {c.title}
        </h2>
        <p className="mt-4 max-w-md text-base text-tinta/65">{c.subtitle}</p>

        <div className="mt-10 mx-auto max-w-2xl overflow-hidden bg-arena-200">
          <video
            controls
            preload="metadata"
            poster="/videos/poster.jpg"
            className="w-full"
            playsInline
          >
            <source src="/videos/muestra-producto.mp4" type="video/mp4" />
          </video>
        </div>
      </div>
    </section>
  );
}
