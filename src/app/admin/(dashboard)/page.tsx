import { products } from "@/lib/products";
import { mockOrders, mockCustomers } from "@/lib/admin-data";

export default function AdminHomePage() {
  const stockBajo = products.filter((p) => p.stock <= 5).length;
  const pedidosPendientes = mockOrders.filter((o) => o.estado === "Pendiente").length;

  const cards = [
    { label: "Productos", value: products.length },
    { label: "Stock bajo (≤5)", value: stockBajo },
    { label: "Pedidos pendientes", value: pedidosPendientes },
    { label: "Clientes registrados", value: mockCustomers.length },
  ];

  return (
    <div>
      <h1 className="font-display text-3xl text-tinta">Resumen</h1>
      <p className="mt-2 text-sm text-tinta/60">
        Vista general de la tienda. Los datos de pedidos y clientes son de
        ejemplo — se conectan a la base de datos real en el backend (ver Parte 3).
      </p>

      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => (
          <div key={c.label} className="border border-linea bg-hueso p-6">
            <p className="text-3xl font-display text-tinta">{c.value}</p>
            <p className="mt-1 text-sm text-tinta/60">{c.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
