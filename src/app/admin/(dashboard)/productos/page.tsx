"use client";

import { useState } from "react";
import Image from "next/image";
import { products as initialProducts } from "@/lib/products";

export default function AdminProductosPage() {
  const [items, setItems] = useState(initialProducts);

  const updateField = (slug: string, field: "price" | "stock", value: number) => {
    setItems((prev) =>
      prev.map((p) => (p.slug === slug ? { ...p, [field]: value } : p))
    );
  };

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-display text-3xl text-tinta">Productos</h1>
        <button className="bg-tinta px-5 py-2.5 text-sm uppercase tracking-widish text-hueso hover:bg-cuero-700">
          Nuevo producto
        </button>
      </div>
      <p className="mt-2 text-sm text-tinta/60">
        Edita precio y stock directamente en la tabla. Estos cambios son de
        demostración: para que se guarden de verdad, conecta esta pantalla a
        tu API (ver Parte 3).
      </p>

      <div className="mt-8 overflow-x-auto border border-linea bg-hueso">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="border-b border-linea text-xs uppercase tracking-widish text-tinta/50">
            <tr>
              <th className="px-4 py-3">Foto</th>
              <th className="px-4 py-3">Nombre</th>
              <th className="px-4 py-3">Categoría</th>
              <th className="px-4 py-3">Precio (S/)</th>
              <th className="px-4 py-3">Stock</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-linea">
            {items.map((p) => (
              <tr key={p.slug}>
                <td className="px-4 py-3">
                  <div className="relative h-12 w-12 overflow-hidden bg-arena-200">
                    <Image src={p.images[0]} alt={p.name} fill sizes="48px" className="object-cover" />
                  </div>
                </td>
                <td className="px-4 py-3 text-tinta">{p.name}</td>
                <td className="px-4 py-3 capitalize text-tinta/70">{p.category}</td>
                <td className="px-4 py-3">
                  <input
                    type="number"
                    value={p.price}
                    onChange={(e) => updateField(p.slug, "price", Number(e.target.value))}
                    className="w-24 border border-linea bg-transparent px-2 py-1"
                  />
                </td>
                <td className="px-4 py-3">
                  <input
                    type="number"
                    value={p.stock}
                    onChange={(e) => updateField(p.slug, "stock", Number(e.target.value))}
                    className="w-20 border border-linea bg-transparent px-2 py-1"
                  />
                </td>
                <td className="px-4 py-3 text-right">
                  <button className="text-xs uppercase tracking-widish text-cuero-600 hover:underline">
                    Editar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
