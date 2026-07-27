"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ShoppingBag, Check } from "lucide-react";
import { Product } from "@/types/product";
import { useCart } from "@/lib/cart-context";
import { Locale, t, localeHref } from "@/lib/i18n";

export default function ProductActions({
  product,
  locale = "es",
}: {
  product: Product;
  locale?: Locale;
}) {
  const { addItem } = useCart();
  const router = useRouter();
  const [added, setAdded] = useState(false);
  const outOfStock = product.stock <= 0;
  const c = t(locale).productActions;

  const handleAdd = () => {
    if (outOfStock) return;
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  const handleBuyNow = () => {
    if (outOfStock) return;
    addItem(product);
    router.push(localeHref(locale, "/carrito"));
  };

  if (outOfStock) {
    return (
      <div className="mt-8 border border-linea px-6 py-4 text-center text-sm text-tinta/60">
        {c.agotado}
      </div>
    );
  }

  return (
    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
      <button
        onClick={handleBuyNow}
        className="flex-1 bg-tinta px-7 py-3.5 text-sm uppercase tracking-widish text-hueso transition-colors duration-300 ease-andino hover:bg-cuero-700"
      >
        {c.comprarAhora}
      </button>
      <button
        onClick={handleAdd}
        className="flex flex-1 items-center justify-center gap-2 border border-tinta px-7 py-3.5 text-sm uppercase tracking-widish text-tinta transition-colors duration-300 ease-andino hover:bg-tinta hover:text-hueso"
      >
        {added ? <Check size={16} /> : <ShoppingBag size={16} />}
        {added ? c.anadido : c.anadirCarrito}
      </button>
    </div>
  );
}
