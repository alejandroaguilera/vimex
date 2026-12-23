"use server";
import type { EstadoPedido } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import sharp from "sharp";
import { AJUSTES } from "./ajustes";
import { ACABADOS, CATEGORIAS, normaliza, USOS } from "./catalogo";
import { db } from "./db";
import { aCentavos, telefono10, totales } from "./precio";
import { abrirSesion, cerrarSesion, claveCorrecta, exigirAdmin, permitido } from "./sesion";

export type Aviso = { ok?: string; error?: string } | null;
const t = (fd: FormData, k: string) => String(fd.get(k) ?? "").trim();
const entero = (s: string) => (s === "" ? null : /^\d{1,5}$/.test(s) && Number(s) > 0 ? Number(s) : undefined);
const decimal = (s: string) => (s === "" ? null : /^\d{1,3}([.,]\d+)?$/.test(s) ? Number(s.replace(",", ".")) : undefined);

export async function entrar(_: Aviso, fd: FormData): Promise<Aviso> {
  if (!(await permitido("entrar", 8, 15))) return { error: "Demasiados intentos. Espera 15 minutos." };
  if (!claveCorrecta(String(fd.get("clave") ?? ""))) return { error: "Contraseña incorrecta." };
  await abrirSesion();
  redirect("/admin");
}
export async function salir() { await cerrarSesion(); redirect("/admin/entrar"); }

export async function guardarPrecios(_: Aviso, fd: FormData): Promise<Aviso> {
  await exigirAdmin();
  const ids = fd.getAll("id").map(String);
  const vs = await db.variante.findMany({ where: { id: { in: ids } } });
  const malas: string[] = [], cambios = [];
  for (const v of vs) {
    const precioCentavos = aCentavos(t(fd, `precio_${v.id}`)), volCentavos = aCentavos(t(fd, `vol_${v.id}`)), volDesdeCajas = entero(t(fd, `desde_${v.id}`)), piezasCaja = entero(t(fd, `pzs_${v.id}`)), disponible = fd.get(`disp_${v.id}`) === "on";
    if (precioCentavos === undefined || volCentavos === undefined || volDesdeCajas === undefined || piezasCaja === undefined || (volCentavos == null) !== (volDesdeCajas == null) || (volCentavos != null && (precioCentavos == null || volCentavos > precioCentavos))) { malas.push(v.clave); continue; }
    if (precioCentavos !== v.precioCentavos || volCentavos !== v.volCentavos || volDesdeCajas !== v.volDesdeCajas || piezasCaja !== v.piezasCaja || disponible !== v.disponible)
      cambios.push(db.variante.update({ where: { id: v.id }, data: { precioCentavos, volCentavos, volDesdeCajas, piezasCaja, disponible } }));
  }
  if (malas.length) return { error: `No se guardó nada. Revisa: ${malas.join(", ")}. El precio de volumen necesita su mínimo de cajas y debe ser menor al normal.` };
  await db.$transaction(cambios);
  revalidatePath("/", "layout");
  return { ok: cambios.length ? `Se actualizaron ${cambios.length} presentaciones.` : "No había cambios." };
}

export async function crearProducto(_: Aviso, fd: FormData): Promise<Aviso> {
  await exigirAdmin();
  const nombre = t(fd, "nombre").slice(0, 120), categoria = t(fd, "categoria");
  if (!nombre || !CATEGORIAS.some((c) => c.slug === categoria)) return { error: "Escribe un nombre y elige una categoría." };
  const base = normaliza(nombre).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "producto";
  let slug = base;
  for (let i = 2; await db.producto.findUnique({ where: { slug } }); i++) slug = `${base}-${i}`;
  const p = await db.producto.create({ data: { nombre, categoria, slug, acabado: "liso", descripcion: "", activo: false, orden: await db.producto.count(), variantes: { create: { nombre: "Única", clave: slug.toUpperCase().slice(0, 40) } } } });
  redirect(`/admin/productos/${p.id}`);
}

export async function guardarProducto(id: string, _: Aviso, fd: FormData): Promise<Aviso> {
  await exigirAdmin();
  const p = await db.producto.findUnique({ where: { id }, include: { variantes: true } });
  if (!p) return { error: "El producto ya no existe." };
  const nombre = t(fd, "nombre"), categoria = t(fd, "categoria"), acabado = t(fd, "acabado");
  if (!nombre || !CATEGORIAS.some((c) => c.slug === categoria) || !ACABADOS.some((c) => c.slug === acabado)) return { error: "Faltan nombre, categoría o acabado." };
  const cambios = [];
  for (const v of p.variantes) {
    const n = t(fd, `vn_${v.id}`), diametroCm = decimal(t(fd, `vd_${v.id}`)), alturaCm = decimal(t(fd, `va_${v.id}`));
    if (!n || diametroCm === undefined || alturaCm === undefined) return { error: `Revisa las medidas de ${v.clave}.` };
    cambios.push(db.variante.update({ where: { id: v.id }, data: { nombre: n, diametroCm, alturaCm } }));
  }
  const nueva = t(fd, "nueva");
  if (nueva) {
    let clave = `${p.slug}-${normaliza(nueva).replace(/[^a-z0-9]+/g, "-")}`.toUpperCase().slice(0, 60);
    if (await db.variante.findUnique({ where: { clave } })) clave += `-${Date.now().toString(36).toUpperCase()}`;
    cambios.push(db.variante.create({ data: { productoId: id, nombre: nueva, clave, orden: p.variantes.length } }));
  }
  let imagenes = p.imagenes.filter((i) => fd.get(`quitar_${i}`) !== "on");
  const foto = fd.get("foto");
  if (foto instanceof File && foto.size) {
    try {
      const datos = await sharp(Buffer.from(await foto.arrayBuffer())).rotate().resize(900, 1080, { fit: "contain", background: "#ffffff" }).flatten({ background: "#ffffff" }).webp({ quality: 84 }).toBuffer();
      const img = await db.imagen.create({ data: { datos: new Uint8Array(datos) } });
      imagenes = [`/img/${img.id}`, ...imagenes];
    } catch { return { error: "No pudimos leer la foto. Usa JPG, PNG o WebP." }; }
  }
  cambios.push(db.producto.update({ where: { id }, data: { nombre, categoria, acabado, tamano: t(fd, "tamano") || null, descripcion: t(fd, "descripcion"), colores: t(fd, "colores").split(",").map((c) => c.trim()).filter(Boolean), usos: USOS.map((u) => u.slug).filter((u) => fd.get(`uso_${u}`) === "on"), activo: fd.get("activo") === "on", destacado: fd.get("destacado") === "on", imagenes } }));
  await db.$transaction(cambios);
  revalidatePath("/", "layout");
  return { ok: "Producto guardado." };
}

export async function guardarPedido(id: string, _: Aviso, fd: FormData): Promise<Aviso> {
  await exigirAdmin();
  const p = await db.pedido.findUnique({ where: { id }, include: { lineas: true } });
  if (!p) return { error: "El pedido ya no existe." };
  const estado = t(fd, "estado") as EstadoPedido;
  if (!["NUEVO", "COTIZADO", "PAGADO", "ENVIADO", "ENTREGADO", "CANCELADO"].includes(estado)) return { error: "Estado inválido." };
  const lineas = [];
  for (const l of p.lineas) {
    const cajas = entero(t(fd, `cajas_${l.id}`)), piezasCaja = entero(t(fd, `pzs_${l.id}`)), precioCentavos = aCentavos(t(fd, `precio_${l.id}`));
    if (cajas == null || piezasCaja === undefined || precioCentavos === undefined) return { error: `Revisa cajas, piezas y precio de ${l.clave}.` };
    lineas.push({ id: l.id, cajas, piezasCaja, precioCentavos });
  }
  const fleteCentavos = aCentavos(t(fd, "flete"));
  if (fleteCentavos === undefined) return { error: "Revisa el flete." };
  if (!["NUEVO", "CANCELADO"].includes(estado) && (!totales(lineas).completo || fleteCentavos == null)) return { error: "Para cotizar, completa piezas por caja, precio de cada línea y flete (0 si no aplica)." };
  const ligaPago = t(fd, "ligaPago");
  if (ligaPago && !/^https:\/\/\S+$/.test(ligaPago)) return { error: "La liga de pago debe empezar con https://" };
  await db.$transaction([
    ...lineas.map(({ id, ...d }) => db.pedidoLinea.update({ where: { id }, data: d })),
    db.pedido.update({ where: { id }, data: { estado, fleteCentavos, ligaPago: ligaPago || null, guia: t(fd, "guia") || null, mensaje: t(fd, "mensaje") || null } }),
  ]);
  revalidatePath("/admin", "layout");
  return { ok: "Pedido guardado." };
}

export async function guardarAjustes(_: Aviso, fd: FormData): Promise<Aviso> {
  await exigirAdmin();
  const v = Object.fromEntries(Object.keys(AJUSTES).map((k) => [k, t(fd, k)]));
  const w = telefono10(v.whatsapp);
  if (!w) return { error: "El WhatsApp debe tener 10 dígitos." };
  v.whatsapp = w; v.clabe = v.clabe.replace(/\s/g, "");
  if (v.clabe && !/^\d{18}$/.test(v.clabe)) return { error: "La CLABE debe tener 18 dígitos." };
  if (v.clabe && (!v.banco || !v.titular)) return { error: "Agrega banco y titular junto con la CLABE." };
  await db.$transaction(Object.entries(v).map(([clave, valor]) => db.ajuste.upsert({ where: { clave }, create: { clave, valor }, update: { valor } })));
  revalidatePath("/", "layout");
  return { ok: "Ajustes guardados." };
}
