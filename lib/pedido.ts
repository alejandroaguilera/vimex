"use server";
import { randomBytes } from "node:crypto";
import { redirect } from "next/navigation";
import { z } from "zod";
import { nombreCompleto } from "@/components/tarjeta";
import { ESTADOS_MX, medidas } from "./catalogo";
import { db } from "./db";
import { precioPieza, telefono10 } from "./precio";
import { permitido } from "./sesion";

const texto = (max: number) => z.string().trim().max(max);
const Datos = z.object({
  nombre: texto(120).min(2, "Escribe tu nombre."),
  negocio: texto(120),
  telefono: texto(30).refine((t) => telefono10(t) !== null, "Escribe un teléfono de 10 dígitos."),
  correo: texto(160).refine((c) => c === "" || z.email().safeParse(c).success, "Revisa el correo."),
  entrega: z.enum(["ENVIO", "RECOGER"], "Elige cómo quieres recibirlo."),
  cp: texto(10), estadoMx: texto(40), ciudad: texto(100), direccion: texto(300),
  factura: z.boolean(), rfc: texto(20), notas: texto(1000),
}).superRefine((d, c) => {
  if (d.entrega !== "ENVIO") return;
  if (!/^\d{5}$/.test(d.cp)) c.addIssue({ code: "custom", path: ["cp"], message: "Escribe un código postal de 5 dígitos." });
  if (!ESTADOS_MX.includes(d.estadoMx)) c.addIssue({ code: "custom", path: ["estadoMx"], message: "Elige tu estado." });
  if (!d.ciudad) c.addIssue({ code: "custom", path: ["ciudad"], message: "Escribe tu ciudad o municipio." });
});
const Lineas = z.array(z.object({ varianteId: z.string().max(40), color: z.string().max(40).nullable(), cajas: z.number().int().min(1).max(999) })).min(1).max(150);

export type RespuestaPedido = { error?: string; campos?: Record<string, string> } | null;

export async function crearPedido(_: RespuestaPedido, fd: FormData): Promise<RespuestaPedido> {
  if (fd.get("sitio_web")) return { error: "No pudimos enviar el pedido." }; // trampa para bots
  const s = (k: string) => String(fd.get(k) ?? "");
  const r = Datos.safeParse({ ...Object.fromEntries(["nombre", "negocio", "telefono", "correo", "entrega", "cp", "estadoMx", "ciudad", "direccion", "rfc", "notas"].map((k) => [k, s(k)])), factura: fd.get("factura") === "on" });
  if (!r.success) {
    const campos: Record<string, string> = {};
    for (const i of r.error.issues) campos[String(i.path[0])] ??= i.message;
    return { error: "Revisa los campos marcados.", campos };
  }
  let crudas: unknown;
  try { crudas = JSON.parse(s("lineas")); } catch { crudas = null; }
  const l = Lineas.safeParse(crudas);
  if (!l.success) return { error: "Tu pedido está vacío. Agrega al menos una caja." };
  if (!(await permitido("pedido", 8, 60))) return { error: "Recibimos varios pedidos desde tu conexión. Escríbenos por WhatsApp para ayudarte." };

  // Precios y nombres siempre salen de la base, nunca del navegador.
  const vs = await db.variante.findMany({ where: { id: { in: l.data.map((x) => x.varianteId) }, disponible: true, producto: { activo: true } }, include: { producto: true } });
  const mapa = new Map(vs.map((v) => [v.id, v]));
  if (l.data.some((x) => !mapa.has(x.varianteId))) return { error: "Una de las piezas ya no está disponible. Recarga la página para actualizar tu pedido." };
  const cajas = new Map<string, number>();
  for (const x of l.data) cajas.set(x.varianteId, (cajas.get(x.varianteId) ?? 0) + x.cajas);

  const d = r.data, envio = d.entrega === "ENVIO", o = (t: string) => t || null;
  const token = randomBytes(18).toString("base64url");
  await db.pedido.create({
    data: {
      token, nombre: d.nombre, negocio: o(d.negocio), telefono: telefono10(d.telefono)!, correo: o(d.correo), entrega: d.entrega,
      cp: envio ? d.cp : null, estadoMx: envio ? d.estadoMx : null, ciudad: envio ? d.ciudad : null, direccion: envio ? o(d.direccion) : null,
      factura: d.factura, rfc: d.factura ? o(d.rfc.toUpperCase()) : null, notas: o(d.notas), fleteCentavos: envio ? null : 0,
      lineas: { create: l.data.map((x, orden) => {
        const v = mapa.get(x.varianteId)!, p = v.producto;
        const color = x.color && (x.color === "Surtido" || p.colores.includes(x.color)) ? x.color : p.colores.length ? "Surtido" : null;
        return { orden, varianteId: v.id, clave: v.clave, descripcion: [nombreCompleto(p), v.nombre !== "Única" ? v.nombre : medidas(v)].filter(Boolean).join(", "), color, cajas: x.cajas, piezasCaja: v.piezasCaja, precioCentavos: precioPieza(v, cajas.get(v.id)!) };
      }) },
    },
  });
  redirect(`/pedido/${token}?nuevo=1`);
}
