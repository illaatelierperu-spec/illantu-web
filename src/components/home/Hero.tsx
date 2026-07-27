import Image from "next/image";
import Button from "@/components/ui/Button";
import { Locale, t, localeHref } from "@/lib/i18n";

export default function Hero({ locale = "es" }: { locale?: Locale }) {
  const c = t(locale).hero;

  return (
    <section className="relative overflow-hidden">
      <div className="container-content grid min-h-[88vh] grid-cols-1 items-center gap-12 py-16 md:grid-cols-2 md:py-24">
        <div className="order-2 md:order-1">
          <p className="mb-6 font-mono text-xs uppercase tracking-wideish text-cuero-600">
            {c.eyebrow}
          </p>
          <h1 className="font-display text-balance text-5xl leading-[1.05] text-tinta md:text-6xl lg:text-7xl">
            {c.titleA}{" "}
            <em className="not-italic font-medium text-cuero-600">{c.titleEm}</em>.
          </h1>
          <p className="mt-8 max-w-md text-lg leading-relaxed text-tinta/75">
            {c.subtitle}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button href={localeHref(locale, "/productos")} variant="primary">
              {c.ctaPrimary}
            </Button>
            <Button href={localeHref(locale, "/proceso")} variant="outline" showArrow={false}>
              {c.ctaSecondary}
            </Button>
          </div>
        </div>

        <div className="order-1 md:order-2">
          <div className="relative aspect-[4/5] w-full overflow-hidden bg-arena-200">
            <Image
              src="/images/hero/hero-principal.jpg"
              alt="ILLANTU handmade piece in natural leather and alpaca fiber"
              fill
              priority
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
