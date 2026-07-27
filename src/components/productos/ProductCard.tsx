import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types/product";
import { Locale, t, localeHref } from "@/lib/i18n";
import { localizeProduct } from "@/lib/product-i18n";

export default function ProductCard({
  product,
  locale = "es",
}: {
  product: Product;
  locale?: Locale;
}) {
  const p = localizeProduct(product, locale);
  const c = t(locale).productCard;

  return (
    <Link href={`${localeHref(locale, "/productos")}/${product.slug}`} className="group block">
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-arena-200">
        <Image
          src={product.images[0]}
          alt={p.name}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 ease-andino group-hover:scale-[1.04]"
        />
        {product.stock <= 5 && (
          <span className="absolute left-3 top-3 bg-hueso/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widish text-tinta">
            {c.ultimasPiezas}
          </span>
        )}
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
}
