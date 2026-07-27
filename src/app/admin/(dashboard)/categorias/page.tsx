import { CATEGORIES, products } from "@/lib/products";

export default function AdminCategoriasPage() {
  return (
    <div>
      <h1 className="font-display text-3xl text-tinta">Categorías</h1>
      <p className="mt-2 text-sm text-tinta/60">
        Las categorías se usan para filtrar el catálogo. Para agregar una
        nueva, edita <code className="font-mono text-xs">CATEGORIES</code> en{" "}
        <code className="font-mono text-xs">src/lib/products.ts</code> (ver Parte 3).
      </p>

      <div className="mt-8 overflow-x-auto border border-linea bg-hueso">
        <table className="w-full min-w-[420px] text-left text-sm">
          <thead className="border-b border-linea text-xs uppercase tracking-widish text-tinta/50">
            <tr>
              <th className="px-4 py-3">Categoría</th>
              <th className="px-4 py-3">Productos</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-linea">
            {CATEGORIES.map((cat) => (
              <tr key={cat.value}>
                <td className="px-4 py-3 text-tinta">{cat.label}</td>
                <td className="px-4 py-3 text-tinta/70">
                  {products.filter((p) => p.category === cat.value).length}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
