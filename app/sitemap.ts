import type { MetadataRoute } from "next";
import { SITIO } from "@/lib/ajustes";
import { CATEGORIAS } from "@/lib/catalogo";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const productos = await db.producto.findMany({ where: { activo: true }, select: { slug: true, actualizado: true } });
  return [
    ...["", "/catalogo", "/pedido-rapido", "/envios", "/contacto"].map((r) => ({ url: SITIO + r })),
    ...CATEGORIAS.map((c) => ({ url: `${SITIO}/catalogo?categoria=${c.slug}` })),
    ...productos.map((p) => ({ url: `${SITIO}/producto/${p.slug}`, lastModified: p.actualizado })),
  ];
}
