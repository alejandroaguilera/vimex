import { db } from "@/lib/db";

/** Datos frescos de las presentaciones que hay en el carrito. */
export async function GET(req: Request) {
  const ids = (new URL(req.url).searchParams.get("ids") ?? "").split(",").filter(Boolean).slice(0, 150);
  const v = await db.variante.findMany({
    where: { id: { in: ids }, disponible: true, producto: { activo: true } },
    select: { id: true, piezasCaja: true, precioCentavos: true, volCentavos: true, volDesdeCajas: true },
  });
  return Response.json(v, { headers: { "Cache-Control": "no-store" } });
}
