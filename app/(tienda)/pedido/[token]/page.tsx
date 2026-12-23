import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AlEnviar, Copiar } from "@/components/al-enviar";
import { leerAjustes, SITIO, urlWhats } from "@/lib/ajustes";
import { db } from "@/lib/db";
import { importe, pesos, totales } from "@/lib/precio";

export const metadata: Metadata = { title: "Estado de tu pedido", robots: { index: false, follow: false }, referrer: "no-referrer" };

const TEXTO = {
  NUEVO: ["Estamos revisando tu pedido", "Vamos a confirmar existencias, precio y flete. Guarda esta página: aquí aparecerá tu total."],
  COTIZADO: ["Tu total está listo", "Revisa el desglose. Si te conviene, paga con cualquiera de las opciones de abajo."],
  PAGADO: ["Recibimos tu pago", "Estamos preparando tus cajas."],
  ENVIADO: ["Tu pedido va en camino", "Revisa las cajas al recibirlas."],
  ENTREGADO: ["Pedido entregado", "Gracias por tu compra."],
  CANCELADO: ["Pedido cancelado", "Si fue un error, escríbenos por WhatsApp."],
} as const;

export default async function PaginaPedido({ params, searchParams }: { params: Promise<{ token: string }>; searchParams: Promise<{ nuevo?: string }> }) {
  const [p, a, { nuevo }] = await Promise.all([db.pedido.findUnique({ where: { token: (await params).token }, include: { lineas: { orderBy: { orden: "asc" } } } }), leerAjustes(), searchParams]);
  if (!p) notFound();
  const t = totales(p.lineas), [titulo, detalle] = TEXTO[p.estado], url = `${SITIO}/pedido/${p.token}`;
  const cotizado = p.estado !== "NUEVO" && p.estado !== "CANCELADO";
  const total = t.completo && p.fleteCentavos != null ? t.subtotal + p.fleteCentavos : null;
  const pagar = p.estado === "COTIZADO" && total != null;
  const mensaje = p.estado === "NUEVO" ? `Hola, soy ${p.nombre}. Acabo de enviar el pedido ${p.folio} (${t.cajas} ${t.cajas === 1 ? "caja" : "cajas"}): ${url}` : `Hola, escribo por mi pedido ${p.folio}: ${url}`;
  return (
    <div className="marco max-w-4xl pt-10">
      {nuevo && <AlEnviar />}
      <p className="font-semibold text-magenta">Pedido {p.folio}</p>
      <h1 className="mt-1 text-4xl sm:text-5xl">{titulo}</h1>
      <p className="mt-3 max-w-xl text-lg text-humo">{detalle}</p>
      {p.mensaje && <p className="mt-5 whitespace-pre-line rounded-xl bg-vidrio p-4">{p.mensaje}</p>}
      {p.guia && <p className="mt-5 font-semibold">Guía o datos de envío: {p.guia}</p>}
      {p.estado === "NUEVO" && (
        <div className="mt-6 rounded-2xl bg-[#e8f4ec] p-5"><p className="font-semibold">Avísanos por WhatsApp para atenderte más rápido</p><p className="mt-1 text-humo">El mensaje ya lleva tu número de pedido. Solo presiona enviar.</p><a className="boton-whats mt-4" href={urlWhats(a.whatsapp, mensaje)} target="_blank" rel="noopener">Avisar por WhatsApp</a></div>
      )}
      <div className="mt-8 overflow-x-auto">
        <table className="w-full text-left">
          <thead className="border-b-2 border-tinta text-sm"><tr><th className="py-2 pr-3">Pieza</th><th className="px-2 text-right">Cajas</th><th className="hidden px-2 text-right sm:table-cell">Precio por pieza</th><th className="pl-2 text-right">Importe</th></tr></thead>
          <tbody className="divide-y divide-linea">{p.lineas.map((l) => { const i = importe(l); return (
            <tr key={l.id}><td className="py-3 pr-3"><span className="font-semibold">{l.descripcion}</span><span className="block text-sm text-humo">{[l.clave, l.color && `Color: ${l.color}`, l.piezasCaja && `Caja de ${l.piezasCaja}`].filter(Boolean).join(" · ")}</span></td><td className="px-2 text-right tabular-nums">{l.cajas}</td><td className="hidden px-2 text-right tabular-nums sm:table-cell">{l.precioCentavos != null ? pesos(l.precioCentavos) : "Por cotizar"}</td><td className="pl-2 text-right tabular-nums">{i != null ? pesos(i) : "Por cotizar"}</td></tr>); })}</tbody>
        </table>
      </div>
      <dl className="ml-auto mt-4 max-w-xs space-y-1.5">
        {t.subtotal > 0 && <div className="flex justify-between"><dt>Subtotal con IVA</dt><dd className="tabular-nums">{pesos(t.subtotal)}</dd></div>}
        <div className="flex justify-between"><dt>{p.entrega === "RECOGER" ? "Recoger en Guadalupe" : "Flete"}</dt><dd className="tabular-nums">{p.entrega === "RECOGER" && !p.fleteCentavos ? "Sin costo" : p.fleteCentavos != null && cotizado ? pesos(p.fleteCentavos) : "Por cotizar"}</dd></div>
        {cotizado && total != null && <div className="flex justify-between border-t-2 border-tinta pt-2 text-xl font-bold"><dt>Total</dt><dd className="tabular-nums">{pesos(total)}</dd></div>}
      </dl>
      {pagar && (
        <section className="mt-10 rounded-2xl bg-vidrio p-6">
          <h2 className="text-2xl">Pagar {pesos(total)}</h2>
          {p.ligaPago && <a className="boton mt-4" href={p.ligaPago} target="_blank" rel="noopener noreferrer">Pagar en línea</a>}
          {a.clabe && <div className="mt-5"><h3 className="text-lg">Transferencia SPEI</h3><dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1"><dt className="text-humo">Banco</dt><dd>{a.banco}</dd><dt className="text-humo">Titular</dt><dd>{a.titular}</dd><dt className="text-humo">CLABE</dt><dd className="break-all font-semibold tabular-nums">{a.clabe}<Copiar texto={a.clabe} /></dd><dt className="text-humo">Concepto</dt><dd>Pedido {p.folio}</dd></dl></div>}
          <a className="boton-whats mt-6" href={urlWhats(a.whatsapp, `Hola, ya pagué el pedido ${p.folio} por ${pesos(total)}. Te mando mi comprobante. ${url}`)} target="_blank" rel="noopener">{p.ligaPago || a.clabe ? "Enviar comprobante por WhatsApp" : "Acordar el pago por WhatsApp"}</a>
        </section>
      )}
      <section className="mt-10 grid gap-6 border-t border-linea pt-6 text-humo sm:grid-cols-2">
        <div><h2 className="text-lg text-tinta">Entrega</h2><p className="mt-1">{p.entrega === "RECOGER" ? `Recoges en ${a.direccion}` : [p.direccion, p.ciudad, p.estadoMx, p.cp && `C.P. ${p.cp}`].filter(Boolean).join(", ")}</p></div>
        <div><h2 className="text-lg text-tinta">Si algo llega roto</h2><p className="mt-1">{a.roturas}</p></div>
      </section>
      {p.estado !== "NUEVO" && !pagar && <a className="enlace mt-6 inline-block" href={urlWhats(a.whatsapp, mensaje)} target="_blank" rel="noopener">Escribir por WhatsApp sobre este pedido</a>}
    </div>
  );
}
