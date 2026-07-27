"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, X } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import Button from "@/components/ui/Button";
import PaymentOptions from "@/components/pagos/PaymentOptions";

export default function CarritoPageEN() {
  const { items, removeItem, updateQuantity, total } = useCart();

  if (items.length === 0) {
    return (
      <section className="py-24 text-center">
        <div className="container-content">
          <h1 className="font-display text-4xl text-tinta">Your cart is empty</h1>
          <p className="mt-4 text-tinta/60">You haven't added any pieces yet.</p>
          <div className="mt-8 flex justify-center">
            <Button href="/en/productos">View collection</Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 md:py-20">
      <div className="container-content">
        <h1 className="font-display text-4xl text-tinta md:text-5xl">Your cart</h1>

        <div className="mt-12 grid grid-cols-1 gap-16 lg:grid-cols-3">
          <div className="lg:col-span-2 divide-y divide-linea">
            {items.map(({ product, quantity }) => (
              <div key={product.slug} className="flex gap-5 py-6">
                <div className="relative h-28 w-24 flex-shrink-0 overflow-hidden bg-arena-200">
                  <Image src={product.images[0]} alt={product.name} fill sizes="96px" className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col justify-between">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <Link href={`/en/productos/${product.slug}`} className="font-display text-lg text-tinta hover:text-cuero-600">
                        {product.nameEn ?? product.name}
                      </Link>
                      <p className="mt-1 text-sm text-tinta/50">
                        {product.currency === "PEN" ? "S/" : "US$"} {product.price.toFixed(2)}
                      </p>
                    </div>
                    <button
                      onClick={() => removeItem(product.slug)}
                      aria-label={`Remove ${product.nameEn ?? product.name} from cart`}
                      className="text-tinta/40 hover:text-tinta"
                    >
                      <X size={18} />
                    </button>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => updateQuantity(product.slug, quantity - 1)}
                      aria-label="Decrease quantity"
                      className="flex h-8 w-8 items-center justify-center border border-linea hover:border-tinta"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-6 text-center text-sm">{quantity}</span>
                    <button
                      onClick={() => updateQuantity(product.slug, quantity + 1)}
                      aria-label="Increase quantity"
                      className="flex h-8 w-8 items-center justify-center border border-linea hover:border-tinta"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="h-fit border border-linea p-6">
            <div className="flex justify-between text-sm text-tinta/70">
              <span>Subtotal</span>
              <span>S/ {total.toFixed(2)}</span>
            </div>
            <p className="mt-2 text-xs text-tinta/50">
              International shipping costs are calculated in the next step.
            </p>
            <button className="mt-6 w-full bg-tinta px-6 py-3.5 text-sm uppercase tracking-widish text-hueso transition-colors hover:bg-cuero-700">
              Checkout
            </button>
            <PaymentOptions locale="en" />
          </div>
        </div>
      </div>
    </section>
  );
}
