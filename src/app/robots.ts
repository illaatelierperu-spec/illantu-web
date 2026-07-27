import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/carrito", "/en/carrito"],
      },
    ],
    sitemap: "https://illantu.com/sitemap.xml",
  };
}
