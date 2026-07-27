"use client";

import { useState } from "react";
import { Locale } from "@/lib/i18n";

const TEXT = {
  es: {
    nombre: "Nombre",
    correo: "Correo",
    pais: "País",
    mensaje: "Mensaje",
    enviar: "Enviar mensaje",
    enviando: "Enviando...",
    enviadoTitulo: "Mensaje enviado",
    enviadoTexto: "Gracias por escribirnos. Te responderemos lo antes posible.",
  },
  en: {
    nombre: "Name",
    correo: "Email",
    pais: "Country",
    mensaje: "Message",
    enviar: "Send message",
    enviando: "Sending...",
    enviadoTitulo: "Message sent",
    enviadoTexto: "Thanks for writing to us. We'll get back to you as soon as possible.",
  },
};

export default function ContactForm({ locale = "es" }: { locale?: Locale }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const c = TEXT[locale];

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    // Conectar aquí con el servicio de envío real (ver docs/BACKEND.md).
    await new Promise((r) => setTimeout(r, 900));
    setStatus("sent");
  };

  if (status === "sent") {
    return (
      <div className="border border-linea px-6 py-8 text-center">
        <p className="font-display text-xl text-tinta">{c.enviadoTitulo}</p>
        <p className="mt-2 text-sm text-tinta/60">{c.enviadoTexto}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="nombre" className="mb-2 block text-xs uppercase tracking-widish text-tinta/50">
            {c.nombre}
          </label>
          <input
            id="nombre"
            name="nombre"
            required
            type="text"
            className="w-full border border-linea bg-transparent px-4 py-3 text-sm text-tinta outline-none focus:border-cuero-600"
          />
        </div>
        <div>
          <label htmlFor="correo" className="mb-2 block text-xs uppercase tracking-widish text-tinta/50">
            {c.correo}
          </label>
          <input
            id="correo"
            name="correo"
            required
            type="email"
            className="w-full border border-linea bg-transparent px-4 py-3 text-sm text-tinta outline-none focus:border-cuero-600"
          />
        </div>
      </div>

      <div>
        <label htmlFor="pais" className="mb-2 block text-xs uppercase tracking-widish text-tinta/50">
          {c.pais}
        </label>
        <input
          id="pais"
          name="pais"
          type="text"
          className="w-full border border-linea bg-transparent px-4 py-3 text-sm text-tinta outline-none focus:border-cuero-600"
        />
      </div>

      <div>
        <label htmlFor="mensaje" className="mb-2 block text-xs uppercase tracking-widish text-tinta/50">
          {c.mensaje}
        </label>
        <textarea
          id="mensaje"
          name="mensaje"
          required
          rows={5}
          className="w-full border border-linea bg-transparent px-4 py-3 text-sm text-tinta outline-none focus:border-cuero-600"
        />
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="bg-tinta px-8 py-3.5 text-sm uppercase tracking-widish text-hueso transition-colors hover:bg-cuero-700 disabled:opacity-60"
      >
        {status === "sending" ? c.enviando : c.enviar}
      </button>
    </form>
  );
}
