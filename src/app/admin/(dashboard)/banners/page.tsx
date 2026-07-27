"use client";

import { useState } from "react";
import { mockBanners } from "@/lib/admin-data";

export default function AdminBannersPage() {
  const [banners, setBanners] = useState(mockBanners);

  const toggle = (id: string) => {
    setBanners((prev) =>
      prev.map((b) => (b.id === id ? { ...b, activo: !b.activo } : b))
    );
  };

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-display text-3xl text-tinta">Banners</h1>
        <button className="bg-tinta px-5 py-2.5 text-sm uppercase tracking-widish text-hueso hover:bg-cuero-700">
          Nuevo banner
        </button>
      </div>
      <p className="mt-2 text-sm text-tinta/60">
        Activa o desactiva los banners que se muestran en la tienda.
      </p>

      <div className="mt-8 divide-y divide-linea border border-linea bg-hueso">
        {banners.map((b) => (
          <div key={b.id} className="flex items-center justify-between px-4 py-4">
            <span className="text-sm text-tinta">{b.titulo}</span>
            <button
              onClick={() => toggle(b.id)}
              className={`px-3 py-1.5 text-xs uppercase tracking-widish ${
                b.activo ? "bg-oliva-600 text-hueso" : "border border-linea text-tinta/50"
              }`}
            >
              {b.activo ? "Activo" : "Inactivo"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
