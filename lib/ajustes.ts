import { cache } from "react";
import { db } from "./db";

export const AJUSTES = {
  whatsapp: { etiqueta: "WhatsApp que recibe pedidos (10 dígitos)", valor: "8140050501" },
  correo: { etiqueta: "Correo de contacto", valor: "vimexmg@outlook.es" },
  direccion: { etiqueta: "Dirección", valor: "Encino 4640, Col. Valles de la Silla, Guadalupe, N.L." },
  horario: { etiqueta: "Horario de atención (vacío = no se muestra)", valor: "" },
  aviso: { etiqueta: "Aviso en la barra superior (vacío = no se muestra)", valor: "Venta por caja. Flete cotizado antes de pagar." },
  envios: { etiqueta: "Política de envíos", valor: "Puedes recoger en Guadalupe, N.L. o pedir envío. El flete depende del volumen, el peso y el destino, así que lo cotizamos con tu pedido y te lo confirmamos antes de que pagues. No hay cargos sorpresa: si el flete no te conviene, cancelas sin costo." },
  roturas: { etiqueta: "Qué hacer si algo llega roto", valor: "Abre y revisa las cajas al recibirlas. Si una pieza llegó rota, toma fotos de la pieza y del empaque y escríbenos el mismo día por WhatsApp con tu número de pedido para atenderlo." },
  banco: { etiqueta: "Banco", valor: "" },
  titular: { etiqueta: "Titular de la cuenta", valor: "" },
  clabe: { etiqueta: "CLABE (18 dígitos)", valor: "" },
} as const;

export type ClaveAjuste = keyof typeof AJUSTES;
export type Ajustes = Record<ClaveAjuste, string>;

export const leerAjustes = cache(async (): Promise<Ajustes> => {
  const filas = await db.ajuste.findMany();
  const m = new Map(filas.map((f) => [f.clave, f.valor]));
  return Object.fromEntries(Object.entries(AJUSTES).map(([k, d]) => [k, m.get(k) ?? d.valor])) as Ajustes;
});

export const TELEFONOS = [
  { nombre: "José Ángel Muñoz", tel: "8140050501" },
  { nombre: "Verónica Muñoz", tel: "8140050503" },
  { nombre: "José Aldo Muñoz", tel: "8140050502" },
];
export const telBonito = (t: string) => t.replace(/^(\d{2})(\d{4})(\d{4})$/, "$1 $2 $3");
export const urlWhats = (tel: string, texto: string) => `https://wa.me/52${tel}?text=${encodeURIComponent(texto)}`;
export const SITIO = (process.env.SITIO_URL ?? "http://localhost:3000").replace(/\/$/, "");
export const INDEXAR = process.env.INDEXAR === "si";
