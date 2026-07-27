import { Suspense } from "react";
import type { Metadata } from "next";
import { products, CATEGORIES } from "@/lib/products";
import ProductCard from "@/components/productos/ProductCard";
import CategoryFilter from "@/components/productos/CategoryFilter";

export const metadata: Metadata = {
  title: "Productos",
  description:
    "Catálogo de piezas artesanales en cuero natural y fibra de alpaca: alpacas, cuyes, osos, leones y llaveros.",
};

export default async function ProductosPage({
  searchParams,
}: {
  searchParams: Promise<{ categoria?: string }>;
}) {
  const { categoria } = await searchParams;
  const filtered = categoria
    ? products.filter((p) => p.category === categoria)
    : products;

  const categoryLabel = CATEGORIES.find((c) => c.value === categoria)?.label;

  return (
    <section className="py-16 md:py-20">
      <div className="container-content">
        <p className="mb-4 font-mono text-xs uppercase tracking-wideish text-cuero-600">
          Catálogo
        </p>
        <h1 className="font-display text-4xl leading-tight text-tinta md:text-5xl">
          {categoryLabel ?? "Todas las piezas"}
        </h1>
        <p className="mt-4 max-w-lg text-base text-tinta/65">
          Producción limitada. Cada pieza se hace a mano, así que el stock
          cambia con frecuencia.
        </p>

        <div className="mt-10">
          <Suspense fallback={null}>
            <CategoryFilter />
          </Suspense>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="mt-16 text-center text-tinta/60">
            No hay piezas en esta categoría por el momento.
          </p>
        )}
      </div>
    </section>
  );
}
