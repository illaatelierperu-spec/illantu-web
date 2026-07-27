import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Envíos internacionales",
  description: "Información sobre envíos nacionales e internacionales de ILLANTU.",
};

export default function EnviosPage() {
  return (
    <section className="py-16 md:py-20">
      <div className="container-content max-w-2xl">
        <p className="mb-4 font-mono text-xs uppercase tracking-wideish text-cuero-600">
          Envíos
        </p>
        <h1 className="font-display text-4xl leading-tight text-tinta md:text-5xl">
          Envíos nacionales e internacionales
        </h1>

        <div className="mt-10 space-y-6 text-base leading-relaxed text-tinta/75">
          <p>
            Trabajamos con empresas de transporte confiables para realizar
            envíos dentro de Perú y hacia otros países, incluyendo Estados
            Unidos, Canadá y Europa.
          </p>
          <p>
            Cada pieza se empaca cuidando que llegue en las mismas
            condiciones en las que sale de nuestro taller. Al ser productos
            artesanales, el tiempo de preparación puede variar según la
            disponibilidad de cada pieza.
          </p>
          <p>
            Si tienes dudas sobre el envío a tu país o el tiempo estimado de
            entrega, escríbenos por WhatsApp o correo antes de comprar y con
            gusto te orientamos.
          </p>
        </div>
      </div>
    </section>
  );
}
