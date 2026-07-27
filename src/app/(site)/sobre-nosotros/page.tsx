import type { Metadata } from "next";
import Image from "next/image";
import WeaveDivider from "@/components/ui/WeaveDivider";

export const metadata: Metadata = {
  title: "Sobre nosotros",
  description:
    "Somos un pequeño grupo que trabaja junto a artesanos peruanos, priorizando la calidad sobre la cantidad.",
};

export default function SobreNosotrosPage() {
  return (
    <section className="py-16 md:py-20">
      <div className="container-content max-w-3xl">
        <p className="mb-4 font-mono text-xs uppercase tracking-wideish text-cuero-600">
          Sobre nosotros
        </p>
        <h1 className="font-display text-4xl leading-tight text-tinta md:text-5xl">
          Menos productos. Más cuidado.
        </h1>

        <div className="relative mt-12 aspect-[16/9] w-full overflow-hidden bg-arena-200">
          <Image
            src="/images/proceso/taller.jpg"
            alt="Taller artesanal ILLANTU"
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>

        <div className="mt-12 space-y-6 text-base leading-relaxed text-tinta/75 md:text-lg">
          <p>
            ILLANTU es un proyecto pequeño. Somos un grupo reducido que
            trabaja de cerca con artesanos peruanos, con una idea clara:
            priorizar la calidad antes que la cantidad.
          </p>
          <p>
            Nuestros productos se elaboran de forma artesanal, con cuero
            natural y fibra de alpaca. No buscamos tener el catálogo más
            grande, sino que cada pieza que sale de nuestro taller tenga una
            razón de ser: un acabado cuidado, una proporción pensada, un
            material que envejece bien.
          </p>
          <p>
            El nombre ILLANTU es una propuesta de identidad de marca que nos
            conecta con la cultura andina y con Cusco, lugar donde se
            inspira nuestro trabajo. Queremos que esta artesanía llegue a
            más personas, en Perú y en distintas partes del mundo, sin dejar
            de ser lo que es: un oficio hecho con las manos.
          </p>
          <p>
            Es un camino que recién empezamos a construir, y que queremos
            recorrer manteniendo esta misma filosofía: menos piezas, y que
            cada una se sienta especial.
          </p>
        </div>

        <WeaveDivider className="mt-16" />

        <div className="mt-16">
          <h2 className="font-display text-3xl text-tinta">Nuestra filosofía</h2>
          <div className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-3">
            <div>
              <p className="font-display text-xl text-cuero-600">Calidad</p>
              <p className="mt-2 text-sm text-tinta/65">Antes que cantidad, siempre.</p>
            </div>
            <div>
              <p className="font-display text-xl text-cuero-600">Oficio</p>
              <p className="mt-2 text-sm text-tinta/65">Trabajo manual, sin atajos.</p>
            </div>
            <div>
              <p className="font-display text-xl text-cuero-600">Cercanía</p>
              <p className="mt-2 text-sm text-tinta/65">Con los artesanos y con quien compra.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
