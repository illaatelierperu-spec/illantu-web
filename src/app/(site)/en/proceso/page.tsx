import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Our craft",
  description: "How we work natural leather and alpaca fiber into every ILLANTU piece.",
  alternates: { canonical: "/en/proceso" },
};

const ETAPAS = [
  {
    title: "Choosing the material",
    text: "We check the natural leather and alpaca fiber before starting any piece, setting aside anything that doesn't meet our standard.",
  },
  {
    title: "Cutting and structure",
    text: "We define the base of each figure: the proportion and internal structure that will support it over time.",
  },
  {
    title: "Hand dressing",
    text: "The alpaca fiber is worked strand by strand over the structure — a process that can't be rushed without losing quality.",
  },
  {
    title: "Leather finishing",
    text: "We add the leather details and bases, taking care with the stitching and final finish.",
  },
  {
    title: "Quality control",
    text: "Every piece is checked before approval: proportions, stitching, sturdiness, and texture.",
  },
  {
    title: "Packing and shipping",
    text: "We pack with care so the journey, domestic or international, doesn't take away from the piece.",
  },
];

export default function ProcesoPageEN() {
  return (
    <section className="py-16 md:py-20">
      <div className="container-content">
        <p className="mb-4 font-mono text-xs uppercase tracking-wideish text-oliva-600">
          Our craft
        </p>
        <h1 className="max-w-2xl font-display text-4xl leading-tight text-tinta md:text-5xl">
          Every piece takes its time. Here's how we make it.
        </h1>

        <div className="relative mt-12 aspect-[16/9] w-full overflow-hidden bg-arena-200">
          <Image
            src="/images/proceso/proceso-1.jpg"
            alt="Handmade process working leather and alpaca fiber"
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>

        <div className="mt-16 grid grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-2">
          {ETAPAS.map((etapa, i) => (
            <div key={etapa.title} className="border-t border-linea pt-6">
              <p className="font-mono text-xs uppercase tracking-widish text-cuero-600">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h2 className="mt-3 font-display text-2xl text-tinta">{etapa.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-tinta/65">{etapa.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-20 max-w-2xl">
          <h2 className="font-display text-3xl text-tinta">About the materials</h2>
          <p className="mt-4 text-base leading-relaxed text-tinta/70">
            Leather and alpaca fiber have been relevant materials across
            different Andean traditions, used over time for various
            purposes. Today we use them to create contemporary handmade
            objects, without attributing them a specific origin we can't
            verify: they're simply noble materials that we work with
            respect for the craft.
          </p>
        </div>
      </div>
    </section>
  );
}
