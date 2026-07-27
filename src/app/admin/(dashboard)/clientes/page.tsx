import { mockCustomers } from "@/lib/admin-data";

export default function AdminClientesPage() {
  return (
    <div>
      <h1 className="font-display text-3xl text-tinta">Clientes</h1>
      <p className="mt-2 text-sm text-tinta/60">
        Datos de ejemplo. Se conectan a tu base de clientes real desde el backend (Parte 3).
      </p>

      <div className="mt-8 overflow-x-auto border border-linea bg-hueso">
        <table className="w-full min-w-[600px] text-left text-sm">
          <thead className="border-b border-linea text-xs uppercase tracking-widish text-tinta/50">
            <tr>
              <th className="px-4 py-3">Cliente</th>
              <th className="px-4 py-3">Correo</th>
              <th className="px-4 py-3">País</th>
              <th className="px-4 py-3">Pedidos</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-linea">
            {mockCustomers.map((c) => (
              <tr key={c.id}>
                <td className="px-4 py-3 text-tinta">{c.nombre}</td>
                <td className="px-4 py-3 text-tinta/70">{c.correo}</td>
                <td className="px-4 py-3 text-tinta/70">{c.pais}</td>
                <td className="px-4 py-3 text-tinta/70">{c.pedidos}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
