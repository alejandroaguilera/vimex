import { notFound } from "next/navigation";
import { FormAdmin } from "@/components/form-admin";
import { guardarPedido } from "@/lib/admin";
import { SITIO, telBonito, urlWhats } from "@/lib/ajustes";
import { db } from "@/lib/db";
import { pesos, totales } from "@/lib/precio";
import { exigirAdmin } from "@/lib/sesion";

const cent = (c: number | null) => (c == null ? "" : (c / 100).toFixed(2));
export default async function Detalle({ params }: { params: Promise<{ id: string }> }) {
  await exigirAdmin();
  const p = await db.pedido.findUnique({ where: { id: (await params).id }, include: { lineas: { orderBy: { orden: "asc" } } } });
  if (!p) notFound();
  const t = totales(p.lineas), total = t.completo && p.fleteCentavos != null ? t.subtotal + p.fleteCentavos : null, url = `${SITIO}/pedido/${p.token}`;
  const msg = p.estado === "NUEVO" || total == null ? `Hola ${p.nombre}, recibimos tu pedido ${p.folio}. Aquí puedes ver su estado: ${url}` : p.estado === "COTIZADO" ? `Hola ${p.nombre}, tu pedido ${p.folio} ya tiene total: ${pesos(total)}. Aquí ves el desglose y cómo pagar: ${url}` : `Hola ${p.nombre}, hay una actualización de tu pedido ${p.folio}: ${url}`;
  return (
    <>
      <h1 className="text-3xl">Pedido {p.folio}</h1>
      <div className="mt-4 grid gap-4 rounded-2xl bg-vidrio p-5 md:grid-cols-3">
        <p><b>{p.nombre}</b>{p.negocio && <><br />{p.negocio}</>}<br />{telBonito(p.telefono)}{p.correo && <><br />{p.correo}</>}</p>
        <p>{p.entrega === "RECOGER" ? "Recoge en Guadalupe" : <>Envío a {[p.direccion, p.ciudad, p.estadoMx, `C.P. ${p.cp}`].filter(Boolean).join(", ")}</>}<br />{p.factura ? `Factura${p.rfc ? `: ${p.rfc}` : ", falta RFC"}` : "Sin factura"}</p>
        <div>{p.notas && <p className="mb-2 whitespace-pre-line">Notas: {p.notas}</p>}<a className="enlace" href={url} target="_blank">Ver como cliente</a></div>
      </div>
      <FormAdmin key={p.actualizado.toISOString()} accion={guardarPedido.bind(null, p.id)}>
        <div className="mt-6 overflow-x-auto"><table className="w-full min-w-2xl text-left"><thead className="border-b-2 border-tinta text-sm"><tr>{["Pieza", "Cajas", "Piezas por caja", "Precio por pieza con IVA"].map((h) => <th key={h} className="py-2 pr-3">{h}</th>)}</tr></thead><tbody className="divide-y divide-linea">{p.lineas.map((l) => <tr key={l.id}><td className="py-2 pr-3"><b>{l.descripcion}</b><span className="block text-sm text-humo">{l.clave}{l.color && ` · ${l.color}`}</span></td>{([["cajas", l.cajas], ["pzs", l.piezasCaja ?? ""], ["precio", cent(l.precioCentavos)]] as const).map(([k, v]) => <td key={k} className="w-32 pr-3"><input aria-label={`${k} ${l.descripcion}`} name={`${k}_${l.id}`} defaultValue={v} inputMode="decimal" className="campo-chico" /></td>)}</tr>)}</tbody></table></div>
        <p className="mt-4 text-lg">Subtotal guardado: <b>{pesos(t.subtotal)}</b>{total != null && <> · Total con flete: <b>{pesos(total)}</b></>}</p>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <div><label className="etiqueta" htmlFor="flete">Flete con IVA</label><input id="flete" name="flete" defaultValue={cent(p.fleteCentavos)} inputMode="decimal" className="campo" /></div>
          <div><label className="etiqueta" htmlFor="estado">Estado</label><select id="estado" name="estado" defaultValue={p.estado} className="campo">{[["NUEVO", "Por cotizar"], ["COTIZADO", "Cotizado: el cliente ve total y pago"], ["PAGADO", "Pagado"], ["ENVIADO", "Enviado"], ["ENTREGADO", "Entregado"], ["CANCELADO", "Cancelado"]].map(([v, x]) => <option key={v} value={v}>{x}</option>)}</select></div>
          <div><label className="etiqueta" htmlFor="ligaPago">Liga de pago (Mercado Pago, Clip…)</label><input id="ligaPago" name="ligaPago" type="url" defaultValue={p.ligaPago ?? ""} placeholder="https://" className="campo" /></div>
          <div><label className="etiqueta" htmlFor="guia">Paquetería y guía</label><input id="guia" name="guia" defaultValue={p.guia ?? ""} className="campo" /></div>
          <div className="md:col-span-2"><label className="etiqueta" htmlFor="mensaje">Mensaje para el cliente</label><textarea id="mensaje" name="mensaje" rows={2} defaultValue={p.mensaje ?? ""} className="campo" /></div>
        </div>
      </FormAdmin>
      <a className="boton-whats" href={urlWhats(p.telefono, msg)} target="_blank" rel="noopener">Avisar al cliente por WhatsApp</a>
    </>
  );
}
