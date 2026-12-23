import type { MetadataRoute } from "next";
import { INDEXAR, SITIO } from "@/lib/ajustes";

export const dynamic = "force-dynamic";

export default function robots(): MetadataRoute.Robots {
  if (!INDEXAR) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/pedido/", "/carrito", "/api/"] }, sitemap: `${SITIO}/sitemap.xml` };
}
