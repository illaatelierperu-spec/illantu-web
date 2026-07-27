import Image from "next/image";
import WeaveDivider from "@/components/ui/WeaveDivider";
import { Locale, t } from "@/lib/i18n";

export default function Historia({ locale = "es" }: { locale?: Locale }) {
  const c = t(locale).historia;

  return (
    <section className="py-24 md:py-32">
      <WeaveDivider className="mb-24" />
      <div className="container-content grid grid-cols-1 gap-16 md:grid-cols-2 md:items-center">
        <div className="relative aspect-square w-full overflow-hidden bg-arena-200 md:order-2">
          <Image
            src="/images/hero/artesano-trabajando.jpg"
            alt="Artisan hands working leather"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>

        <div className="md:order-1">
          <p className="mb-6 font-mono text-xs uppercase tracking-wideish text-oliva-600">
            {c.eyebrow}
          </p>
          <h2 className="font-display text-4xl leading-tight text-tinta md:text-5xl">
            {c.title}
          </h2>
          <div className="mt-8 space-y-5 text-base leading-relaxed text-tinta/75 md:text-lg">
            <p>{c.p1}</p>
            <p>{c.p2}</p>
            <p>{c.p3}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
