import type { Metadata } from "next";
import FAQAccordion, { FAQItem } from "@/components/faq/FAQAccordion";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers about materials, shipping, payment, and care for ILLANTU pieces.",
  alternates: { canonical: "/en/faq" },
};

const FAQS: FAQItem[] = [
  {
    pregunta: "Are the products handmade?",
    respuesta:
      "Yes. Every piece is handmade, so there may be small natural variations between units of the same model.",
  },
  {
    pregunta: "What materials do you use?",
    respuesta:
      "We work mainly with natural leather and alpaca fiber. Leather and alpaca fiber have been relevant materials across different Andean traditions, and today we use them to create contemporary handmade pieces.",
  },
  {
    pregunta: "Do you ship internationally?",
    respuesta:
      "Yes. We work with reliable carriers for domestic and international shipping to the United States, Canada, Europe, and other destinations.",
  },
  {
    pregunta: "Do you have a physical store?",
    respuesta:
      "No. We operate exclusively through our online store, which lets us keep costs low and focus on the quality of each piece.",
  },
  {
    pregunta: "What payment methods do you accept?",
    respuesta:
      "We're enabling PayPal, Google Pay, and Mercado Pago as payment options for customers in Peru and abroad.",
  },
  {
    pregunta: "How should I care for my piece?",
    respuesta:
      "We recommend avoiding direct, prolonged sunlight, dry-cleaning with a soft cloth, and keeping the piece away from moisture.",
  },
  {
    pregunta: "What happens if a product is sold out?",
    respuesta:
      "Since these are limited-production pieces, restocking can take time. Write to us and we'll gladly let you know when it's back.",
  },
];

export default function FAQPageEN() {
  return (
    <section className="py-16 md:py-20">
      <div className="container-content max-w-3xl">
        <p className="mb-4 font-mono text-xs uppercase tracking-wideish text-cuero-600">
          Help
        </p>
        <h1 className="font-display text-4xl leading-tight text-tinta md:text-5xl">
          Frequently asked questions
        </h1>
        <div className="mt-12">
          <FAQAccordion items={FAQS} />
        </div>
      </div>
    </section>
  );
}
