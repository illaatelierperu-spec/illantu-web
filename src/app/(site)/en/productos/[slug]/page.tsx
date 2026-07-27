import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { products, getProductBySlug, getRelatedProducts } from "@/lib/products";
import { localizeProduct } from "@/lib/product-i18n";
import ProductGallery from "@/components/productos/ProductGallery";
import ProductActions from "@/components/productos/ProductActions";
import ProductCard from "@/components/productos/ProductCard";
import PaymentOptions from "@/components/pagos/PaymentOptions";
import ProductSchema from "@/components/seo/ProductSchema";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  const p = localizeProduct(product, "en");

  return {
    title: p.name,
    description: p.shortDescription,
    alternates: { canonical: `/en/productos/${product.slug}` },
    openGraph: {
      title: `${p.name} — ILLANTU`,
      description: p.shortDescription,
      images: [{ url: product.images[0] }],
    },
  };
}

export default async function ProductoPageEN({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const p = localizeProduct(product, "en");
  const related = getRelatedProducts(product);

  return (
    <section className="py-12 md:py-16">
      <div className="container-content">
        <nav className="mb-10 text-sm text-tinta/50">
          <Link href="/en/productos" className="hover:text-tinta">Shop</Link>
          <span className="mx-2">/</span>
          <span className="text-tinta/70">{p.name}</span>
        </nav>

        <div className="grid grid-cols-1 gap-14 md:grid-cols-2">
          <ProductGallery images={product.images} productName={p.name} locale="en" />

          <div>
            <p className="font-mono text-xs uppercase tracking-wideish text-cuero-600">
              {product.size ?? "One-of-a-kind piece"}
            </p>
            <h1 className="mt-3 font-display text-4xl leading-tight text-tinta md:text-5xl">
              {p.name}
            </h1>
            <p className="mt-4 text-2xl text-cuero-600">
              {product.currency === "PEN" ? "S/" : "US$"} {product.price.toFixed(2)}
            </p>

            <p className="mt-6 text-base leading-relaxed text-tinta/75">{p.presentation}</p>
            <p className="mt-4 text-base leading-relaxed text-tinta/70">{p.description}</p>

            <ProductActions product={product} locale="en" />
            <PaymentOptions locale="en" />

            <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2">
              <div>
                <p className="mb-3 font-mono text-xs uppercase tracking-widish text-tinta/50">
                  Features
                </p>
                <ul className="space-y-2 text-sm text-tinta/70">
                  {p.characteristics.map((c) => (
                    <li key={c}>— {c}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="mb-3 font-mono text-xs uppercase tracking-widish text-tinta/50">
                  Materials
                </p>
                <ul className="space-y-2 text-sm text-tinta/70">
                  {product.material.map((m) => (
                    <li key={m}>— {m}</li>
                  ))}
                </ul>
              </div>
              <div className="sm:col-span-2">
                <p className="mb-3 font-mono text-xs uppercase tracking-widish text-tinta/50">
                  Care
                </p>
                <ul className="space-y-2 text-sm text-tinta/70">
                  {p.care.map((c) => (
                    <li key={c}>— {c}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <div className="mt-28">
            <h2 className="font-display text-3xl text-tinta">You might also like</h2>
            <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((rp) => (
                <ProductCard key={rp.slug} product={rp} locale="en" />
              ))}
            </div>
          </div>
        )}
      </div>

      <ProductSchema product={product} />
    </section>
  );
}
