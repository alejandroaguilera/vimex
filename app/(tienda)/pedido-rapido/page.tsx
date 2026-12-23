import type { Metadata } from "next";
import { PedidoRapido } from "@/components/pedido-rapido";
import { nombreCompleto } from "@/components/tarjeta";
import { CATEGORIAS } from "@/lib/catalogo";
import { db } from "@/lib/db";

export const metadata: Metadata = { title: "Pedido rápido", description: "Todo el catálogo en una sola lista. Escribe cuántas cajas quieres de cada pieza.", alternates: { canonical: "/pedido-rapido" } };

export default async function Rapido() {
  const ps = await db.producto.findMany({ where: { activo: true }, include: { variantes: { where: { disponible: true }, orderBy: { orden: "asc" } } }, orderBy: { orden: "asc" } });
  const grupos = CATEGORIAS.map((c) => ({ slug: c.slug, nombre: c.nombre, filas: ps.filter((p) => p.categoria === c.slug).flatMap((p) => p.variantes.map((v) => ({
    varianteId: v.id, clave: v.clave, slug: p.slug, nombre: nombreCompleto(p), version: v.nombre === "Única" ? "" : v.nombre, diametroCm: v.diametroCm, alturaCm: v.alturaCm, imagen: v.imagen ?? p.imagenes[0] ?? "", colores: p.colores,
    piezasCaja: v.piezasCaja, precioCentavos: v.precioCentavos, volCentavos: v.volCentavos, volDesdeCajas: v.volDesdeCajas }))) })).filter((g) => g.filas.length);
  return <div className="marco pt-8"><h1 className="text-4xl sm:text-5xl">Pedido rápido</h1><p className="mt-2 max-w-2xl text-lg text-humo">Todo el catálogo en una lista. Escribe cuántas cajas quieres de cada pieza y agrégalas juntas.</p><PedidoRapido grupos={grupos} /></div>;
}
