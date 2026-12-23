import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";

const DIAS = 14;
const secreto = () => {
  const s = process.env.SESSION_SECRET;
  if (!s) throw new Error("Falta SESSION_SECRET");
  return s;
};
const hash = (t: string) => createHash("sha256").update(t).digest();
const firma = (t: string) => createHmac("sha256", secreto()).update(t).digest("hex");

export function claveCorrecta(intento: string) {
  const real = process.env.ADMIN_PASSWORD;
  return !!real && timingSafeEqual(hash(intento), hash(real));
}

export async function abrirSesion() {
  const vence = String(Date.now() + DIAS * 864e5);
  (await cookies()).set("vimex_admin", `${vence}.${firma(vence)}`, {
    httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: DIAS * 86400,
  });
}
export async function cerrarSesion() {
  (await cookies()).delete("vimex_admin");
}
export async function esAdmin() {
  const [vence, f] = ((await cookies()).get("vimex_admin")?.value ?? "").split(".");
  if (!vence || !f || !(Number(vence) > Date.now())) return false;
  return timingSafeEqual(hash(f), hash(firma(vence)));
}
export async function exigirAdmin() {
  if (!(await esAdmin())) redirect("/admin/entrar");
}

/** Límite simple en memoria (una sola instancia). True = permitido. */
const golpes = new Map<string, number[]>();
export async function permitido(accion: string, max: number, minutos: number) {
  const h = await headers();
  const ip = h.get("x-real-ip") ?? h.get("x-forwarded-for")?.split(",").pop()?.trim() ?? "?";
  const llave = `${accion}:${ip}`, ahora = Date.now();
  if (golpes.size > 5000) golpes.clear();
  const previos = (golpes.get(llave) ?? []).filter((t) => ahora - t < minutos * 6e4);
  if (previos.length >= max) return false;
  golpes.set(llave, [...previos, ahora]);
  return true;
}
