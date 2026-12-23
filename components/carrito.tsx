"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { precioPieza, totales, type VariantePrecio } from "@/lib/precio";

export type LineaCarrito = VariantePrecio & {
  varianteId: string; slug: string; nombre: string; detalle: string; imagen: string; color: string | null; cajas: number;
};
type Ctx = {
  lineas: LineaCarrito[]; listo: boolean;
  agregar: (l: LineaCarrito[]) => void;
  cambiar: (llave: string, cajas: number) => void;
  vaciar: () => void;
  refrescar: () => Promise<string[]>;
};

export const llaveDe = (l: Pick<LineaCarrito, "varianteId" | "color">) => `${l.varianteId}|${l.color ?? ""}`;
export const MAX_CAJAS = 999;
const C = createContext<Ctx | null>(null);
const GUARDADO = "vimex-carrito-v1";

export function CarritoProvider({ children }: { children: React.ReactNode }) {
  const [lineas, setLineas] = useState<LineaCarrito[]>([]);
  const [listo, setListo] = useState(false);

  useEffect(() => {
    const leer = () => {
      try { const d = JSON.parse(localStorage.getItem(GUARDADO) ?? "[]"); if (Array.isArray(d)) setLineas(d); } catch { /* carrito dañado: empieza vacío */ }
    };
    leer(); setListo(true);
    const otra = (e: StorageEvent) => { if (e.key === GUARDADO) leer(); };
    addEventListener("storage", otra);
    return () => removeEventListener("storage", otra);
  }, []);
  useEffect(() => { if (listo) try { localStorage.setItem(GUARDADO, JSON.stringify(lineas)); } catch { /* sin almacenamiento */ } }, [lineas, listo]);

  const agregar = useCallback((nuevas: LineaCarrito[]) => setLineas((prev) => {
    const m = new Map(prev.map((l) => [llaveDe(l), l]));
    for (const n of nuevas) {
      const k = llaveDe(n);
      m.set(k, { ...n, cajas: Math.min(MAX_CAJAS, (m.get(k)?.cajas ?? 0) + n.cajas) });
    }
    return [...m.values()];
  }), []);
  const cambiar = useCallback((k: string, cajas: number) => setLineas((prev) =>
    cajas < 1 ? prev.filter((l) => llaveDe(l) !== k) : prev.map((l) => (llaveDe(l) === k ? { ...l, cajas: Math.min(MAX_CAJAS, Math.floor(cajas)) } : l))), []);
  const vaciar = useCallback(() => setLineas([]), []);
  /** Actualiza precios y quita lo que ya no se vende. Devuelve los nombres retirados. */
  const refrescar = useCallback(async () => {
    const guardadas: LineaCarrito[] = JSON.parse(localStorage.getItem(GUARDADO) ?? "[]");
    if (!guardadas.length) return [];
    const r = await fetch(`/api/variantes?ids=${[...new Set(guardadas.map((l) => l.varianteId))].join(",")}`);
    if (!r.ok) return [];
    const frescas = new Map(((await r.json()) as (VariantePrecio & { id: string })[]).map(({ id, ...v }) => [id, v]));
    setLineas((prev) => prev.filter((l) => frescas.has(l.varianteId)).map((l) => ({ ...l, ...frescas.get(l.varianteId)! })));
    return guardadas.filter((l) => !frescas.has(l.varianteId)).map((l) => l.nombre);
  }, []);

  const valor = useMemo(() => ({ lineas, listo, agregar, cambiar, vaciar, refrescar }), [lineas, listo, agregar, cambiar, vaciar, refrescar]);
  return <C.Provider value={valor}>{children}</C.Provider>;
}

export function useCarrito() {
  const c = useContext(C);
  if (!c) throw new Error("Falta CarritoProvider");
  return c;
}

/** Aplica precio por volumen sumando las cajas de la misma presentación en todos sus colores. */
export function conPrecio(lineas: LineaCarrito[]) {
  const porVariante = new Map<string, number>();
  for (const l of lineas) porVariante.set(l.varianteId, (porVariante.get(l.varianteId) ?? 0) + l.cajas);
  const items = lineas.map((l) => ({ ...l, unitario: precioPieza(l, porVariante.get(l.varianteId)!) }));
  return { items, ...totales(items.map((i) => ({ cajas: i.cajas, piezasCaja: i.piezasCaja, precioCentavos: i.unitario }))) };
}

export function Cantidad({ valor, onChange, nombre, min = 1 }: { valor: number; onChange: (n: number) => void; nombre: string; min?: number }) {
  return (
    <div className="inline-flex items-center rounded-full border border-[#8fa3a8] bg-white">
      <button type="button" className="size-11 text-xl disabled:opacity-30" disabled={valor <= min} onClick={() => onChange(valor - 1)} aria-label={`Quitar una caja de ${nombre}`}>−</button>
      <input inputMode="numeric" value={valor} aria-label={`Cajas de ${nombre}`} className="w-11 bg-transparent text-center text-base font-semibold tabular-nums"
        onFocus={(e) => e.target.select()}
        onChange={(e) => onChange(Math.min(MAX_CAJAS, Math.max(min, Number(e.target.value.replace(/\D/g, "")) || min)))} />
      <button type="button" className="size-11 text-xl" onClick={() => onChange(Math.min(MAX_CAJAS, valor + 1))} aria-label={`Agregar una caja de ${nombre}`}>+</button>
    </div>
  );
}
