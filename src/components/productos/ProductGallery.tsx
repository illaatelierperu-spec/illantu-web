"use client";

import { useState } from "react";
import Image from "next/image";
import { Locale } from "@/lib/i18n";

export default function ProductGallery({
  images,
  productName,
  locale = "es",
}: {
  images: string[];
  productName: string;
  locale?: Locale;
}) {
  const [active, setActive] = useState(0);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });
  const [zooming, setZooming] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPos({ x, y });
  };

  return (
    <div>
      <div
        className="relative aspect-square w-full overflow-hidden bg-arena-200 cursor-zoom-in"
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setZooming(true)}
        onMouseLeave={() => setZooming(false)}
      >
        <Image
          src={images[active]}
          alt={`${productName} — ${locale === "en" ? "photo" : "foto"} ${active + 1}`}
          fill
          priority
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-200 ease-out"
          style={
            zooming
              ? { transform: "scale(1.8)", transformOrigin: `${zoomPos.x}% ${zoomPos.y}%` }
              : undefined
          }
        />
      </div>

      {images.length > 1 && (
        <div className="mt-4 flex gap-3">
          {images.map((img, i) => (
            <button
              key={img}
              onClick={() => setActive(i)}
              aria-label={`${locale === "en" ? "View photo" : "Ver foto"} ${i + 1} ${locale === "en" ? "of" : "de"} ${productName}`}
              className={`relative h-20 w-20 overflow-hidden border transition-colors ${
                active === i ? "border-tinta" : "border-linea"
              }`}
            >
              <Image src={img} alt="" fill sizes="80px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
