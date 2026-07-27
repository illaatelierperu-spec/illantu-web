import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Proceso artesanal",
  description: "Cómo trabajamos el cuero natural y la fibra de alpaca en cada pieza ILLANTU.",
};

/**
 * Cada etapa puede tener una foto opcional.
 * Para agregar una: coloca el archivo en public/images/proceso/
 * y escribe su ruta en el campo "image" (o déjalo vacío si no quieres foto ahí).
 */
const ETAPAS = [
  {
    title: "Selección del material",
    text: "Revisamos el cuero natural y la fibra de alpaca antes de empezar cualquier pieza, descartando lo que no cumple con nuestro estándar.",
    image: "",
  },
  {
    title: "Corte y estructura",
    text: "Se define la base de cada figura: la proporción y la estructura interna que le dará soporte con el tiempo.",
    image: "",
  },
  {
    title: "Vestido a mano",
    text: "La fibra de alpaca se trabaja hebra por hebra sobre la estructura, un proceso que no se puede acelerar sin perder calidad.",
    image: "",
  },
  {
    title: "Acabado en cuero",
    text: "Se añaden los detalles y bases en cuero natural, cuidando las costuras y el acabado final.",
    image: "",
  },
  {
    title: "Control de calidad",
    text: "Cada pieza se revisa antes de aprobarse: proporciones, costuras, firmeza y textura.",
    image: "",
  },
  {
    title: "Empaque y envío",
    text: "Empacamos con cuidado para que el viaje, nacional o internacional, no le quite valor a la pieza.",
    image: "",
  },
];

/**
 * Galería libre de fotos adicionales del proceso, con su propio texto.
 * Para agregar una foto nueva: copia uno de estos bloques { image, caption }
 * dentro de los corchetes [ ... ] de abajo, cambia la ruta y el texto.
 */
const GALERIA = [
  {
    image: "/images/proceso/taller.jpg",
    caption: "Nuestro taller, donde se preparan los cueros antes de cada pieza.",
  },
  {
    image: "/images/proceso/proceso-1.jpg",
    caption: "Pieles secándose al aire libre, un paso previo al curtido artesanal.",
  },
];

export default function ProcesoPage() {
  return (
    <section className="py-16 md:py-20">
      <div className="container-content">
        <p className="mb-4 font-mono text-xs uppercase tracking-wideish text-oliva-600">
          Proceso artesanal
        </p>
        <h1 className="max-w-2xl font-display text-4xl leading-tight text-tinta md:text-5xl">
          Cada pieza toma su tiempo. Así es como la hacemos.
        </h1>

        <div className="relative mt-12 aspect-[16/9] w-full overflow-hidden bg-arena-200">
          <Image
            src="/images/proceso/proceso-1.jpg"
            alt="Proceso artesanal de trabajo del cuero y la fibra de alpaca"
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

              {etapa.image && (
                <div className="relative mt-4 aspect-[4/3] w-full overflow-hidden bg-arena-200">
                  <Image
                    src={etapa.image}
                    alt={etapa.title}
                    fill
                    sizes="(min-width: 768px) 45vw, 100vw"
                    className="object-cover"
                  />
                </div>
              )}

              <p className="mt-3 text-sm leading-relaxed text-tinta/65">{etapa.text}</p>
            </div>
          ))}
        </div>

        {/* Galería de fotos adicionales del proceso */}
        {GALERIA.length > 0 && (
          <div className="mt-24">
            <h2 className="font-display text-3xl text-tinta">Detrás de cada pieza</h2>
            <div className="mt-10 grid grid-cols-1 gap-10 sm:grid-cols-2">
              {GALERIA.map((foto) => (
                <figure key={foto.image}>
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-arena-200">
                    <Image
                      src={foto.image}
                      alt={foto.caption}
                      fill
                      sizes="(min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="mt-3 text-sm text-tinta/60">{foto.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}

        <div className="mt-20 max-w-2xl">
          <h2 className="font-display text-3xl text-tinta">Sobre los materiales</h2>
          <p className="mt-4 text-base leading-relaxed text-tinta/70">
            El cuero y la fibra de alpaca han sido materiales importantes en
            distintas tradiciones andinas, usados a lo largo del tiempo para
            fines variados. Hoy los usamos para crear objetos artesanales
            contemporáneos, sin atribuirles un origen específico que no
            podemos verificar: son, simplemente, materiales nobles que
            trabajamos con respeto por el oficio.
          </p>
        </div>
      </div>
    </section>
  );
}
