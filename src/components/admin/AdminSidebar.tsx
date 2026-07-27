"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import {
  LayoutDashboard,
  Package,
  ClipboardList,
  Users,
  Image as ImageIcon,
  Tags,
  LogOut,
} from "lucide-react";

const LINKS = [
  { href: "/admin", label: "Resumen", icon: LayoutDashboard },
  { href: "/admin/productos", label: "Productos", icon: Package },
  { href: "/admin/pedidos", label: "Pedidos", icon: ClipboardList },
  { href: "/admin/clientes", label: "Clientes", icon: Users },
  { href: "/admin/banners", label: "Banners", icon: ImageIcon },
  { href: "/admin/categorias", label: "Categorías", icon: Tags },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-full flex-shrink-0 border-b border-linea bg-hueso md:w-56 md:border-b-0 md:border-r md:min-h-screen">
      <div className="p-6">
        <p className="font-display text-xl text-tinta">ILLANTU</p>
        <p className="text-xs uppercase tracking-widish text-tinta/40">Panel admin</p>
      </div>
      <nav className="flex flex-row overflow-x-auto px-3 pb-4 md:flex-col md:overflow-visible">
        {LINKS.map((link) => {
          const active = pathname === link.href;
          const Icon = link.icon;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-3 whitespace-nowrap rounded px-3 py-2.5 text-sm transition-colors ${
                active ? "bg-tinta text-hueso" : "text-tinta/70 hover:bg-arena-200"
              }`}
            >
              <Icon size={16} strokeWidth={1.5} />
              {link.label}
            </Link>
          );
        })}
      </nav>
      <div className="px-3 pb-6">
        <button
          onClick={() => signOut({ callbackUrl: "/admin/login" })}
          className="flex w-full items-center gap-3 rounded px-3 py-2.5 text-sm text-tinta/60 hover:bg-arena-200 hover:text-tinta"
        >
          <LogOut size={16} strokeWidth={1.5} />
          Cerrar sesión
        </button>
      </div>
    </aside>
  );
}
