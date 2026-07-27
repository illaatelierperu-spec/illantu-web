import { Hand, Leaf, Gem, Globe2, ShieldCheck, Package } from "lucide-react";
import { Locale, t } from "@/lib/i18n";

const ICONS = [Hand, Leaf, Gem, Package, Globe2, ShieldCheck];

export default function PorQueElegirnos({ locale = "es" }: { locale?: Locale }) {
  const c = t(locale).porQueElegirnos;

  return (
    <section className="bg-tinta py-24 text-hueso md:py-32">
      <div className="container-content">
        <p className="mb-6 font-mono text-xs uppercase tracking-wideish text-oliva-400">
          {c.eyebrow}
        </p>
        <h2 className="max-w-lg font-display text-4xl leading-tight md:text-5xl">
          {c.title}
        </h2>

        <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {c.razones.map((razon, i) => {
            const Icon = ICONS[i];
            return (
              <div key={razon.title} className="border-t border-hueso/15 pt-6">
                <Icon size={22} strokeWidth={1.5} className="text-cuero-400" />
                <h3 className="mt-4 font-display text-xl">{razon.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-hueso/65">{razon.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
