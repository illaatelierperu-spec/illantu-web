# Backend real para ILLANTU

Este documento explica cómo pasar de los datos de ejemplo
(`src/lib/products.ts`, `src/lib/admin-data.ts`) a un backend real con
base de datos, pedidos persistentes y pagos funcionando. El login del
panel `/admin` (NextAuth + credenciales) **ya está implementado** — lo
que falta es la capa de datos.

## 1. Elegir base de datos

Recomendado para este tamaño de proyecto: **Supabase** (Postgres
gestionado, gratis para empezar, con panel visual) o **Neon** +
**Prisma** como ORM. Cualquiera de las dos funciona bien con Next.js
en Vercel.

## 2. Esquema sugerido (SQL)

```sql
create table products (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  category text not null,
  short_description text,
  description text,
  presentation text,
  characteristics text[],
  material text[],
  care text[],
  price numeric not null,
  currency text default 'PEN',
  size text,
  images text[],
  stock integer default 0,
  featured boolean default false,
  created_at timestamptz default now()
);

create table customers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text unique not null,
  country text,
  created_at timestamptz default now()
);

create table orders (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid references customers(id),
  status text default 'pending', -- pending | paid | shipped | delivered
  total numeric not null,
  currency text default 'PEN',
  payment_method text, -- paypal | google_pay | mercado_pago
  created_at timestamptz default now()
);

create table order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid references orders(id) on delete cascade,
  product_id uuid references products(id),
  quantity integer not null,
  unit_price numeric not null
);
```

## 3. Reemplazar los datos de ejemplo por API real

Patrón recomendado: crear rutas en `src/app/api/`, por ejemplo:

- `src/app/api/products/route.ts` → `GET` (listar) / `POST` (crear, protegido)
- `src/app/api/products/[slug]/route.ts` → `GET` / `PATCH` / `DELETE`
- `src/app/api/orders/route.ts` → `GET` (protegido, para `/admin/pedidos`) / `POST` (crear pedido desde el checkout)

Cada ruta usa el cliente de tu base de datos (Supabase JS client o
Prisma Client) en vez de los arrays de `src/lib/`. Las páginas que hoy
importan `products` desde `src/lib/products.ts` pasarían a hacer
`fetch("/api/products")` (o, mejor, una función `getProducts()` en
`src/lib/products.ts` que internamente consulte la base de datos —
así casi no tienes que tocar los componentes).

Protege las rutas de escritura (`POST`, `PATCH`, `DELETE`) verificando
la sesión de NextAuth del mismo modo que el middleware protege
`/admin`:

```ts
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

const session = await getServerSession(authOptions);
if (!session) {
  return new Response("No autorizado", { status: 401 });
}
```

## 4. Pagos: PayPal, Google Pay, Mercado Pago

Los tres se integran con el mismo patrón general:

1. El cliente confirma la compra en `/carrito` → tu frontend llama a
   una ruta API (`/api/checkout/mercado-pago`, por ejemplo) que crea
   la preferencia de pago usando el SDK oficial de cada plataforma.
2. Esa ruta redirige al cliente a la pasarela de pago.
3. La pasarela llama a un **webhook** propio (`/api/webhooks/mercado-pago`)
   cuando el pago se confirma — ahí es donde marcas el pedido como
   `paid` en tu base de datos.

Documentación oficial para cada una:
- Mercado Pago: SDK de Checkout Pro.
- PayPal: PayPal Checkout SDK (Orders API v2).
- Google Pay: Google Pay API for Web (normalmente combinada con
  Stripe o el propio Mercado Pago como procesador subyacente).

No actives ninguna en producción sin probarla primero en modo
sandbox/pruebas de cada plataforma.

## 5. Variables de entorno adicionales

Cuando conectes la base de datos y los pagos, tu `.env.local` crecerá
con algo como:

```
DATABASE_URL=
MERCADOPAGO_ACCESS_TOKEN=
PAYPAL_CLIENT_ID=
PAYPAL_CLIENT_SECRET=
```

(Además de `ADMIN_EMAIL`, `ADMIN_PASSWORD_HASH`, `NEXTAUTH_SECRET` y
`NEXTAUTH_URL`, que ya están en `.env.example`.)

## 6. Despliegue

Vercel es la opción más simple para un proyecto Next.js como este.
Al desplegar, agrega ahí las mismas variables de entorno que tienes
en `.env.local` (Project Settings → Environment Variables) y actualiza
`NEXTAUTH_URL` a tu dominio real.
