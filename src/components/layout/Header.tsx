"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { Locale, t, localeHref } from "@/lib/i18n";

export default function Header({ locale = "es" }: { locale?: Locale }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { count } = useCart();
  const nav = t(locale).nav;
  const pathname = usePathname();

  // Ruta equivalente en el otro idioma (quita o pone el prefijo /en)
  const otherLocalePath =
    locale === "en"
      ? pathname.replace(/^\/en/, "") || "/"
      : `/en${pathname === "/" ? "" : pathname}`;

  const NAV_LINKS = [
    { href: localeHref(locale, "/productos"), label: nav.productos },
    { href: localeHref(locale, "/sobre-nosotros"), label: nav.sobreNosotros },
    { href: localeHref(locale, "/proceso"), label: nav.proceso },
    { href: localeHref(locale, "/faq"), label: nav.faq },
    { href: localeHref(locale, "/contacto"), label: nav.contacto },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-300 ease-andino ${
        scrolled ? "bg-arena/95 backdrop-blur-sm border-b border-linea" : "bg-transparent"
      }`}
    >
      <div className="container-content flex h-20 items-center justify-between">
        <Link
          href={localeHref(locale, "/")}
          className="font-display text-2xl tracking-wideish text-tinta"
          onClick={() => setOpen(false)}
        >
          ILLANTU
        </Link>

        <nav className="hidden md:flex items-center gap-10">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-tinta/80 hover:text-cuero-600 transition-colors duration-200"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-5">
          <Link
            href={otherLocalePath}
            className="hidden text-xs uppercase tracking-widish text-tinta/60 hover:text-cuero-600 sm:block"
          >
            {locale === "es" ? "EN" : "ES"}
          </Link>

          <Link
            href={localeHref(locale, "/carrito")}
            aria-label={nav.carrito}
            className="relative text-tinta hover:text-cuero-600 transition-colors duration-200"
          >
            <ShoppingBag size={20} strokeWidth={1.5} />
            {count > 0 && (
              <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-cuero-600 text-[10px] text-hueso">
                {count}
              </span>
            )}
          </Link>

          <button
            className="md:hidden text-tinta"
            aria-label={open ? nav.cerrarMenu : nav.abrirMenu}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* Menú móvil */}
      {open && (
        <div className="md:hidden bg-arena border-t border-linea">
          <nav className="container-content flex flex-col py-6">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-3 text-lg font-display text-tinta border-b border-linea/60 last:border-none"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
