import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "International shipping",
  description: "Information about domestic and international shipping from ILLANTU.",
  alternates: { canonical: "/en/envios" },
};

export default function EnviosPageEN() {
  return (
    <section className="py-16 md:py-20">
      <div className="container-content max-w-2xl">
        <p className="mb-4 font-mono text-xs uppercase tracking-wideish text-cuero-600">
          Shipping
        </p>
        <h1 className="font-display text-4xl leading-tight text-tinta md:text-5xl">
          Domestic and international shipping
        </h1>

        <div className="mt-10 space-y-6 text-base leading-relaxed text-tinta/75">
          <p>
            We work with reliable carriers to ship within Peru and to other
            countries, including the United States, Canada, and Europe.
          </p>
          <p>
            Every piece is packed with care so it arrives in the same
            condition it left our workshop. Since these are handmade
            products, preparation time can vary depending on each piece's
            availability.
          </p>
          <p>
            If you have questions about shipping to your country or the
            estimated delivery time, write to us on WhatsApp or email before
            you buy and we'll be glad to help.
          </p>
        </div>
      </div>
    </section>
  );
}
