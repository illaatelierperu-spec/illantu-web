"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

export interface FAQItem {
  pregunta: string;
  respuesta: string;
}

export default function FAQAccordion({ items }: { items: FAQItem[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="divide-y divide-linea border-t border-b border-linea">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.pregunta}>
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between py-6 text-left"
            >
              <span className="font-display text-lg text-tinta pr-6">{item.pregunta}</span>
              <Plus
                size={18}
                className={`flex-shrink-0 text-cuero-600 transition-transform duration-300 ease-andino ${
                  isOpen ? "rotate-45" : ""
                }`}
              />
            </button>
            <div
              className={`grid overflow-hidden transition-all duration-300 ease-andino ${
                isOpen ? "grid-rows-[1fr] pb-6" : "grid-rows-[0fr]"
              }`}
            >
              <p className="overflow-hidden text-sm leading-relaxed text-tinta/65">
                {item.respuesta}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
