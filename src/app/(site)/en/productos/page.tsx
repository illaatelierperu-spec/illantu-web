import { Suspense } from "react";
import type { Metadata } from "next";
import { products, CATEGORIES } from "@/lib/products";
import ProductCard from "@/components/productos/ProductCard";
import CategoryFilter from "@/components/productos/CategoryFilter";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Catalog of handmade pieces in natural leather and alpaca fiber: alpacas, guinea pigs, bears, lions and keychains.",
  alternates: { canonical: "/en/productos" },
};

export default async function ProductosPageEN({
  searchParams,
}: {
  searchParams: Promise<{ categoria?: string }>;
}) {
  const { categoria } = await searchParams;
  const filtered = categoria ? products.filter((p) => p.category === categoria) : products;
  const categoryLabel = CATEGORIES.find((c) => c.value === categoria)?.labelEn;

  return (
    <section className="py-16 md:py-20">
      <div className="container-content">
        <p className="mb-4 font-mono text-xs uppercase tracking-wideish text-cuero-600">
          Catalog
        </p>
        <h1 className="font-display text-4xl leading-tight text-tinta md:text-5xl">
          {categoryLabel ?? "All pieces"}
        </h1>
        <p className="mt-4 max-w-lg text-base text-tinta/65">
          Limited production. Every piece is handmade, so stock changes often.
        </p>

        <div className="mt-10">
          <Suspense fallback={null}>
            <CategoryFilter locale="en" />
          </Suspense>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard key={product.slug} product={product} locale="en" />
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="mt-16 text-center text-tinta/60">
            No pieces in this category right now.
          </p>
        )}
      </div>
    </section>
  );
}
