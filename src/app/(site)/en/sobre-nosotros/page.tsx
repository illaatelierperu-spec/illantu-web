import type { Metadata } from "next";
import Image from "next/image";
import WeaveDivider from "@/components/ui/WeaveDivider";

export const metadata: Metadata = {
  title: "About us",
  description:
    "We're a small group working closely with Peruvian artisans, prioritizing quality over quantity.",
  alternates: { canonical: "/en/sobre-nosotros" },
};

export default function SobreNosotrosPageEN() {
  return (
    <section className="py-16 md:py-20">
      <div className="container-content max-w-3xl">
        <p className="mb-4 font-mono text-xs uppercase tracking-wideish text-cuero-600">
          About us
        </p>
        <h1 className="font-display text-4xl leading-tight text-tinta md:text-5xl">
          Fewer products. More care.
        </h1>

        <div className="relative mt-12 aspect-[16/9] w-full overflow-hidden bg-arena-200">
          <Image
            src="/images/proceso/taller.jpg"
            alt="ILLANTU workshop"
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>

        <div className="mt-12 space-y-6 text-base leading-relaxed text-tinta/75 md:text-lg">
          <p>
            ILLANTU is a small project. We're a small group working closely
            with Peruvian artisans, with one clear idea: prioritize quality
            over quantity.
          </p>
          <p>
            Our products are handmade, using natural leather and alpaca
            fiber. We're not after the biggest catalog — we want every piece
            that leaves our workshop to have a reason to exist: a careful
            finish, a thought-out proportion, a material that ages well.
          </p>
          <p>
            The name ILLANTU is a brand identity concept that connects us to
            Andean culture and to Cusco, where our work draws its
            inspiration. We want this craftsmanship to reach more people, in
            Peru and around the world, without losing what it is: a trade
            made with hands.
          </p>
          <p>
            It's a path we're just beginning to build, and one we want to
            walk while keeping this same philosophy: fewer pieces, and each
            one made to feel special.
          </p>
        </div>

        <WeaveDivider className="mt-16" />

        <div className="mt-16">
          <h2 className="font-display text-3xl text-tinta">Our philosophy</h2>
          <div className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-3">
            <div>
              <p className="font-display text-xl text-cuero-600">Quality</p>
              <p className="mt-2 text-sm text-tinta/65">Over quantity, always.</p>
            </div>
            <div>
              <p className="font-display text-xl text-cuero-600">Craft</p>
              <p className="mt-2 text-sm text-tinta/65">Manual work, no shortcuts.</p>
            </div>
            <div>
              <p className="font-display text-xl text-cuero-600">Closeness</p>
              <p className="mt-2 text-sm text-tinta/65">With the artisans and with whoever buys.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
