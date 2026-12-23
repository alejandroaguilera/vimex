import type { Producto, Variante } from "@prisma/client";
import Image from "next/image";
import Link from "next/link";
import { COLOR_HEX, medidas } from "@/lib/catalogo";
import { pesos } from "@/lib/precio";

export type ProductoV = Producto & { variantes: Variante[] };
export const nombreCompleto = (p: { nombre: string; tamano: string | null }) => (p.tamano ? `${p.nombre} ${p.tamano}` : p.nombre);

export function precioDesde(vs: Variante[]) {
  const ps = vs.flatMap((v) => (v.precioCentavos == null ? [] : [v.precioCentavos]));
  return ps.length ? Math.min(...ps) : null;
}

function resumen(p: ProductoV) {
  if (p.variantes.length > 1) return `${p.variantes.length} ${p.variantes.every((v) => v.diametroCm === p.variantes[0].diametroCm && v.alturaCm === p.variantes[0].alturaCm) ? "opciones" : "medidas"}`;
  return p.variantes[0] ? medidas(p.variantes[0]) : null;
}

export function Tarjeta({ p, prioridad }: { p: ProductoV; prioridad?: boolean }) {
  const desde = precioDesde(p.variantes);
  const pzs = [...new Set(p.variantes.flatMap((v) => (v.piezasCaja ? [v.piezasCaja] : [])))].sort((a, b) => a - b);
  return (
    <Link href={`/producto/${p.slug}`} className="group flex flex-col">
      <div className="relative aspect-5/6 overflow-hidden rounded-xl bg-vidrio transition-colors group-hover:bg-vidrio2">
        {p.imagenes[0] && <Image src={p.imagenes[0]} alt={nombreCompleto(p)} fill priority={prioridad} sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw" className="foto object-cover" />}
      </div>
      <h3 className="mt-3 text-base leading-snug group-hover:text-magenta sm:text-lg">{nombreCompleto(p)}</h3>
      <p className="mt-1 text-sm text-humo">{[resumen(p), pzs.length ? `caja de ${pzs.length > 1 ? `${pzs[0]} a ${pzs.at(-1)}` : pzs[0]} pzas` : null].filter(Boolean).join(" · ")}</p>
      {p.colores.length > 1 && (
        <p className="mt-2 flex gap-1.5" aria-label={`Colores: ${p.colores.join(", ")}`}>{p.colores.map((c) => <span key={c} className="size-4 rounded-full ring-1 ring-black/10" style={{ background: COLOR_HEX[c] ?? "#ccc" }} />)}</p>
      )}
      <p className="mt-1.5 text-sm font-semibold">{desde != null ? `${p.variantes.length > 1 ? "Desde " : ""}${pesos(desde)} por pieza` : "Precio con tu cotización"}</p>
    </Link>
  );
}
