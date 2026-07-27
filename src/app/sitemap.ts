import { MetadataRoute } from "next";
import { products } from "@/lib/products";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://illantu.com";
  const paths = ["", "/productos", "/sobre-nosotros", "/proceso", "/faq", "/contacto", "/envios"];

  const staticRoutes = paths.flatMap((path) => [
    {
      url: `${base}${path}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.7,
    },
    {
      url: `${base}/en${path}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: path === "" ? 0.9 : 0.6,
    },
  ]);

  const productRoutes = products.flatMap((p) => [
    {
      url: `${base}/productos/${p.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    },
    {
      url: `${base}/en/productos/${p.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    },
  ]);

  return [...staticRoutes, ...productRoutes];
}
