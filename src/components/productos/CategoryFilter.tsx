"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { CATEGORIES } from "@/lib/products";
import { Locale, t, localeHref } from "@/lib/i18n";

export default function CategoryFilter({ locale = "es" }: { locale?: Locale }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const active = searchParams.get("categoria");
  const c = t(locale).categoryFilter;
  const base = localeHref(locale, "/productos");

  const setCategory = (value: string | null) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set("categoria", value);
    } else {
      params.delete("categoria");
    }
    router.push(`${base}${params.toString() ? `?${params.toString()}` : ""}`);
  };

  return (
    <div className="flex flex-wrap gap-3">
      <button
        onClick={() => setCategory(null)}
        className={`px-4 py-2 text-sm tracking-wide transition-colors ${
          !active ? "bg-tinta text-hueso" : "border border-linea text-tinta/70 hover:border-tinta"
        }`}
      >
        {c.todas}
      </button>
      {CATEGORIES.map((cat) => (
        <button
          key={cat.value}
          onClick={() => setCategory(cat.value)}
          className={`px-4 py-2 text-sm tracking-wide transition-colors ${
            active === cat.value
              ? "bg-tinta text-hueso"
              : "border border-linea text-tinta/70 hover:border-tinta"
          }`}
        >
          {locale === "en" ? cat.labelEn : cat.label}
        </button>
      ))}
    </div>
  );
}
