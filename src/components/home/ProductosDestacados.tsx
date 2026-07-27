import Image from "next/image";
import Link from "next/link";
import { featuredProducts } from "@/lib/products";
import Button from "@/components/ui/Button";
import { Locale, t, localeHref } from "@/lib/i18n";
import { localizeProduct } from "@/lib/product-i18n";

export default function ProductosDestacados({ locale = "es" }: { locale?: Locale }) {
  const c = t(locale).destacados;

  return (
    <section className="py-24 md:py-32">
      <div className="container-content">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-6 font-mono text-xs uppercase tracking-wideish text-cuero-600">
              {c.eyebrow}
            </p>
            <h2 className="font-display text-4xl leading-tight text-tinta md:text-5xl">
              {c.title}
            </h2>
          </div>
          <Button href={localeHref(locale, "/productos")} variant="ghost">
            {c.verTodo}
          </Button>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product) => {
            const p = localizeProduct(product, locale);
            return (
              <Link
                key={product.slug}
                href={`${localeHref(locale, "/productos")}/${product.slug}`}
                className="group block"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-arena-200">
                  <Image
                    src={product.images[0]}
                    alt={p.name}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 ease-andino group-hover:scale-[1.04]"
                  />
                </div>
                <div className="mt-4">
                  <h3 className="font-display text-lg text-tinta">{p.name}</h3>
                  <p className="mt-1 text-sm text-tinta/60">{p.shortDescription}</p>
                  <p className="mt-2 text-sm text-cuero-600">
                    {product.currency === "PEN" ? "S/" : "US$"} {product.price.toFixed(2)}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
