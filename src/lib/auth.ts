import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";

/**
 * Autenticación del panel /admin.
 *
 * Usa UN solo usuario administrador definido por variables de entorno
 * (ver .env.example). Es suficiente para un equipo pequeño operando
 * la tienda. Si más adelante necesitas varios usuarios con distintos
 * permisos, reemplaza el "authorize" de abajo por una consulta a tu
 * base de datos (ver notas de backend al final de esta parte).
 */
export const authOptions: NextAuthOptions = {
  session: { strategy: "jwt" },
  pages: {
    signIn: "/admin/login",
  },
  providers: [
    CredentialsProvider({
      name: "Credenciales",
      credentials: {
        email: { label: "Correo", type: "email" },
        password: { label: "Contraseña", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;

        const adminEmail = process.env.ADMIN_EMAIL;
        const adminPasswordHash = process.env.ADMIN_PASSWORD_HASH;

        if (!adminEmail || !adminPasswordHash) {
          console.error(
            "Faltan ADMIN_EMAIL o ADMIN_PASSWORD_HASH en las variables de entorno."
          );
          return null;
        }

        if (credentials.email.toLowerCase() !== adminEmail.toLowerCase()) {
          return null;
        }

        const valid = await bcrypt.compare(credentials.password, adminPasswordHash);
        if (!valid) return null;

        return { id: "admin", email: adminEmail, name: "Administrador ILLANTU" };
      },
    }),
  ],
  callbacks: {
    async jwt({ token }) {
      return token;
    },
    async session({ session }) {
      return session;
    },
  },
};
