import Link from "next/link";
import type { EstadoPedido } from "@prisma/client";
import { db } from "@/lib/db";
import { pesos, totales } from "@/lib/precio";
import { exigirAdmin } from "@/lib/sesion";

const E: Record<EstadoPedido, string> = { NUEVO: "Por cotizar", COTIZADO: "Cotizados", PAGADO: "Pagados", ENVIADO: "Enviados", ENTREGADO: "Entregados", CANCELADO: "Cancelados" };
export default async function Pedidos({ searchParams }: { searchParams: Promise<{ estado?: string }> }) {
  await exigirAdmin();
  const { estado } = await searchParams, f = estado && estado in E ? (estado as EstadoPedido) : undefined;
  const [ps, cuenta] = await Promise.all([db.pedido.findMany({ where: { estado: f }, include: { lineas: true }, orderBy: { creado: "desc" }, take: 200 }), db.pedido.groupBy({ by: ["estado"], _count: true })]);
  return (
    <>
      <h1 className="text-3xl">Pedidos</h1>
      <div className="mt-4 flex flex-wrap gap-2"><Link className={`ficha ${!f ? "ficha-activa" : ""}`} href="/admin">Todos</Link>{Object.entries(E).map(([k, t]) => <Link key={k} className={`ficha ${f === k ? "ficha-activa" : ""}`} href={`/admin?estado=${k}`}>{t} {cuenta.find((c) => c.estado === k)?._count ?? 0}</Link>)}</div>
      {ps.length ? <div className="mt-6 overflow-x-auto"><table className="w-full min-w-2xl text-left"><thead className="border-b-2 border-tinta text-sm"><tr>{["Pedido", "Fecha", "Cliente", "Entrega", "Cajas", "Total", "Estado"].map((h) => <th key={h} className="py-2 pr-4">{h}</th>)}</tr></thead><tbody className="divide-y divide-linea">{ps.map((p) => { const t = totales(p.lineas); return (
        <tr key={p.id}><td className="py-3 pr-4"><Link className="enlace" href={`/admin/pedidos/${p.id}`}>{p.folio}</Link></td><td className="pr-4 text-sm">{p.creado.toLocaleString("es-MX", { timeZone: "America/Monterrey", dateStyle: "medium", timeStyle: "short" })}</td><td className="pr-4">{p.nombre}{p.negocio && <span className="block text-sm text-humo">{p.negocio}</span>}</td><td className="pr-4 text-sm">{p.entrega === "RECOGER" ? "Recoge" : `${p.ciudad}, ${p.estadoMx}`}</td><td className="pr-4 tabular-nums">{t.cajas}</td><td className="pr-4 tabular-nums">{t.completo && p.fleteCentavos != null ? pesos(t.subtotal + p.fleteCentavos) : "Por cotizar"}</td><td>{E[p.estado]}</td></tr>); })}</tbody></table></div> : <p className="mt-8 text-humo">No hay pedidos aquí todavía.</p>}
    </>
  );
}
