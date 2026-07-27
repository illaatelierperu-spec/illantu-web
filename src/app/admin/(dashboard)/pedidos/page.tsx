import { mockOrders } from "@/lib/admin-data";

const ESTADO_COLOR: Record<string, string> = {
  Pendiente: "text-cuero-600",
  Enviado: "text-oliva-600",
  Entregado: "text-tinta/60",
};

export default function AdminPedidosPage() {
  return (
    <div>
      <h1 className="font-display text-3xl text-tinta">Pedidos</h1>
      <p className="mt-2 text-sm text-tinta/60">
        Datos de ejemplo. Se conectan a pedidos reales desde el backend (Parte 3).
      </p>

      <div className="mt-8 overflow-x-auto border border-linea bg-hueso">
        <table className="w-full min-w-[600px] text-left text-sm">
          <thead className="border-b border-linea text-xs uppercase tracking-widish text-tinta/50">
            <tr>
              <th className="px-4 py-3">Pedido</th>
              <th className="px-4 py-3">Cliente</th>
              <th className="px-4 py-3">Fecha</th>
              <th className="px-4 py-3">Total</th>
              <th className="px-4 py-3">Estado</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-linea">
            {mockOrders.map((o) => (
              <tr key={o.id}>
                <td className="px-4 py-3 text-tinta">{o.id}</td>
                <td className="px-4 py-3 text-tinta/80">{o.cliente}</td>
                <td className="px-4 py-3 text-tinta/60">{o.fecha}</td>
                <td className="px-4 py-3 text-tinta/80">S/ {o.total.toFixed(2)}</td>
                <td className={`px-4 py-3 font-medium ${ESTADO_COLOR[o.estado]}`}>{o.estado}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
