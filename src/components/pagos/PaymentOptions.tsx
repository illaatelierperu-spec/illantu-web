import { Locale, t } from "@/lib/i18n";

const METODOS = [{ label: "PayPal" }, { label: "Google Pay" }, { label: "Mercado Pago" }];

/**
 * Muestra las opciones de pago previstas para el checkout.
 * Estos botones son de interfaz: la integración real con cada
 * pasarela de pago se conecta en el backend (ver docs/BACKEND.md).
 */
export default function PaymentOptions({ locale = "es" }: { locale?: Locale }) {
  const c = t(locale).pagos;

  return (
    <div className="mt-6 border-t border-linea pt-6">
      <p className="mb-3 font-mono text-xs uppercase tracking-widish text-tinta/50">
        {c.titulo}
      </p>
      <div className="flex flex-wrap gap-3">
        {METODOS.map((m) => (
          <span key={m.label} className="border border-linea px-4 py-2 text-sm text-tinta/70">
            {m.label}
          </span>
        ))}
      </div>
    </div>
  );
}
