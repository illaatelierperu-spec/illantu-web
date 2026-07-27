import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import WeaveDivider from "@/components/ui/WeaveDivider";
import { Locale, t, localeHref } from "@/lib/i18n";

export default function Footer({ locale = "es" }: { locale?: Locale }) {
  const f = t(locale).footer;

  return (
    <footer className="bg-tinta text-hueso/90 mt-32">
      <WeaveDivider className="opacity-60" />

      <div className="container-content grid grid-cols-1 gap-12 py-16 md:grid-cols-4">
        <div>
          <p className="font-display text-2xl tracking-wideish text-hueso">ILLANTU</p>
          <p className="mt-4 text-sm leading-relaxed text-hueso/70 max-w-xs">{f.tagline}</p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-wideish text-hueso/50 mb-4">{f.tienda}</p>
          <ul className="space-y-3 text-sm">
            <li><Link href={localeHref(locale, "/productos")} className="hover:text-cuero-400 transition-colors">{f.todosProductos}</Link></li>
            <li><Link href={`${localeHref(locale, "/productos")}?categoria=alpaca`} className="hover:text-cuero-400 transition-colors">{f.alpacas}</Link></li>
            <li><Link href={`${localeHref(locale, "/productos")}?categoria=cuy`} className="hover:text-cuero-400 transition-colors">{f.cuyes}</Link></li>
            <li><Link href={`${localeHref(locale, "/productos")}?categoria=llavero`} className="hover:text-cuero-400 transition-colors">{f.llaveros}</Link></li>
          </ul>
        </div>

        <div>
          <p className="text-xs uppercase tracking-wideish text-hueso/50 mb-4">{f.compania}</p>
          <ul className="space-y-3 text-sm">
            <li><Link href={localeHref(locale, "/sobre-nosotros")} className="hover:text-cuero-400 transition-colors">{locale === "en" ? "About us" : "Sobre nosotros"}</Link></li>
            <li><Link href={localeHref(locale, "/proceso")} className="hover:text-cuero-400 transition-colors">{locale === "en" ? "Our craft" : "Proceso artesanal"}</Link></li>
            <li><Link href={localeHref(locale, "/faq")} className="hover:text-cuero-400 transition-colors">FAQ</Link></li>
            <li><Link href={localeHref(locale, "/envios")} className="hover:text-cuero-400 transition-colors">{f.envios}</Link></li>
          </ul>
        </div>

        <div>
          <p className="text-xs uppercase tracking-wideish text-hueso/50 mb-4">{f.contacto}</p>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2">
              <Phone size={15} strokeWidth={1.5} />
              <a href="https://wa.me/51900000000" className="hover:text-cuero-400 transition-colors">
                {f.whatsapp}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={15} strokeWidth={1.5} />
              <a href="mailto:hola@illantu.com" className="hover:text-cuero-400 transition-colors">
                hola@illantu.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-hueso/10">
        <div className="container-content flex flex-col gap-4 py-6 text-xs text-hueso/50 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} ILLANTU. {f.derechos}</p>
          <div className="flex gap-6">
            <Link href={localeHref(locale, "/politica-privacidad")} className="hover:text-hueso/80 transition-colors">{f.privacidad}</Link>
            <Link href={localeHref(locale, "/terminos")} className="hover:text-hueso/80 transition-colors">{f.terminos}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
