import type { Metadata } from "next";
import FAQAccordion, { FAQItem } from "@/components/faq/FAQAccordion";

export const metadata: Metadata = {
  title: "Preguntas frecuentes",
  description: "Respuestas sobre materiales, envíos, pagos y cuidados de las piezas ILLANTU.",
};

const FAQS: FAQItem[] = [
  {
    pregunta: "¿Los productos son hechos a mano?",
    respuesta:
      "Sí. Cada pieza es trabajada artesanalmente, por lo que puede haber pequeñas variaciones naturales entre unidades del mismo modelo.",
  },
  {
    pregunta: "¿Qué materiales utilizan?",
    respuesta:
      "Trabajamos principalmente con cuero natural y fibra de alpaca. El cuero y la fibra de alpaca han sido materiales relevantes en distintas tradiciones andinas, y hoy los usamos para crear piezas artesanales contemporáneas.",
  },
  {
    pregunta: "¿Hacen envíos internacionales?",
    respuesta:
      "Sí. Trabajamos con empresas de transporte confiables para realizar envíos nacionales e internacionales a Estados Unidos, Canadá, Europa y otros destinos.",
  },
  {
    pregunta: "¿Tienen tienda física?",
    respuesta:
      "No. Atendemos exclusivamente a través de nuestra tienda online, lo que nos permite mantener costos bajos y enfocarnos en la calidad de cada pieza.",
  },
  {
    pregunta: "¿Qué métodos de pago aceptan?",
    respuesta:
      "Estamos habilitando PayPal, Google Pay y Mercado Pago como opciones de pago para clientes en Perú y en el extranjero.",
  },
  {
    pregunta: "¿Cómo debo cuidar mi pieza?",
    respuesta:
      "Recomendamos evitar la exposición directa y prolongada al sol, limpiar en seco con un paño suave y mantener la pieza alejada de la humedad.",
  },
  {
    pregunta: "¿Qué pasa si un producto está agotado?",
    respuesta:
      "Al ser piezas de producción limitada, el stock puede tomar tiempo en reponerse. Escríbenos y con gusto te avisamos cuando vuelva a estar disponible.",
  },
];

export default function FAQPage() {
  return (
    <section className="py-16 md:py-20">
      <div className="container-content max-w-3xl">
        <p className="mb-4 font-mono text-xs uppercase tracking-wideish text-cuero-600">
          Ayuda
        </p>
        <h1 className="font-display text-4xl leading-tight text-tinta md:text-5xl">
          Preguntas frecuentes
        </h1>
        <div className="mt-12">
          <FAQAccordion items={FAQS} />
        </div>
      </div>
    </section>
  );
}
