/**
 * Datos de EJEMPLO para maquetar el panel de administración.
 * En producción, estas listas deben venir de una base de datos real
 * a través de una API (ver instrucciones de backend en la Parte 3).
 */

export interface Order {
  id: string;
  cliente: string;
  fecha: string;
  total: number;
  estado: "Pendiente" | "Enviado" | "Entregado";
}

export const mockOrders: Order[] = [
  { id: "ORD-1001", cliente: "Camila R.", fecha: "2026-07-10", total: 149, estado: "Entregado" },
  { id: "ORD-1002", cliente: "Daniel M.", fecha: "2026-07-15", total: 238, estado: "Enviado" },
  { id: "ORD-1003", cliente: "Sofía V.", fecha: "2026-07-20", total: 89, estado: "Pendiente" },
];

export interface Customer {
  id: string;
  nombre: string;
  correo: string;
  pais: string;
  pedidos: number;
}

export const mockCustomers: Customer[] = [
  { id: "CUS-01", nombre: "Camila R.", correo: "camila@ejemplo.com", pais: "Perú", pedidos: 1 },
  { id: "CUS-02", nombre: "Daniel M.", correo: "daniel@ejemplo.com", pais: "Canadá", pedidos: 2 },
  { id: "CUS-03", nombre: "Sofía V.", correo: "sofia@ejemplo.com", pais: "España", pedidos: 1 },
];

export interface Banner {
  id: string;
  titulo: string;
  activo: boolean;
}

export const mockBanners: Banner[] = [
  { id: "BAN-01", titulo: "Hero — Home principal", activo: true },
  { id: "BAN-02", titulo: "Promoción envío internacional", activo: false },
];
