// Carga inicial: solo crea lo que falta, nunca pisa lo editado en el panel.
import { PrismaClient } from "@prisma/client";
import { catalogo } from "./catalogo.mjs";

const db = new PrismaClient();
const ruta = (n) => (n ? `/catalogo/${n}.webp` : null);
let nuevos = 0;
for (const [orden, { variantes, imagenes, ...p }] of catalogo.entries()) {
  if (await db.producto.findUnique({ where: { slug: p.slug }, select: { id: true } })) continue;
  await db.producto.create({
    data: { colores: [], ...p, orden, imagenes: imagenes.map(ruta), variantes: { create: variantes.map((v, i) => ({ ...v, imagen: ruta(v.imagen), orden: i })) } },
  });
  nuevos++;
}
console.log(`Catálogo: ${nuevos} productos nuevos, ${await db.producto.count()} en total, ${await db.variante.count()} presentaciones`);
await db.$disconnect();
