"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { medidas, normaliza } from "@/lib/catalogo";
import { pesos, type VariantePrecio } from "@/lib/precio";
import { MAX_CAJAS, useCarrito } from "./carrito";

type Fila = VariantePrecio & { varianteId: string; clave: string; slug: string; nombre: string; version: string; diametroCm: number | null; alturaCm: number | null; imagen: string; colores: string[] };

export function PedidoRapido({ grupos }: { grupos: { slug: string; nombre: string; filas: Fila[] }[] }) {
  const { agregar } = useCarrito();
  const [cant, setCant] = useState<Record<string, number>>({});
  const [color, setColor] = useState<Record<string, string>>({});
  const [q, setQ] = useState("");
  const [aviso, setAviso] = useState("");
  const total = Object.values(cant).reduce((a, b) => a + b, 0);
  const terminos = normaliza(q).split(/\s+/).filter(Boolean);
  const visibles = grupos.map((g) => ({ ...g, filas: g.filas.filter((f) => { const t = normaliza(`${g.nombre} ${f.nombre} ${f.version} ${f.clave}`); return terminos.every((x) => t.includes(x)); }) })).filter((g) => g.filas.length);

  const guardar = () => {
    agregar(grupos.flatMap((g) => g.filas).filter((f) => cant[f.varianteId]).map((f) => ({
      varianteId: f.varianteId, slug: f.slug, nombre: f.nombre, detalle: f.version || (medidas(f) ?? ""), imagen: f.imagen, cajas: cant[f.varianteId],
      color: f.colores.length ? color[f.varianteId] ?? "Surtido" : null, piezasCaja: f.piezasCaja, precioCentavos: f.precioCentavos, volCentavos: f.volCentavos, volDesdeCajas: f.volDesdeCajas })));
    setAviso(`${total} ${total === 1 ? "caja agregada" : "cajas agregadas"} a tu pedido.`); setCant({});
  };
  return (
    <>
      <label htmlFor="filtro" className="sr-only">Filtrar la lista</label>
      <input id="filtro" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filtra por nombre o medida" className="campo mt-6 max-w-md" />
      {visibles.map((g) => (
        <section key={g.slug} className="mt-9">
          <h2 className="border-b-2 border-tinta pb-2 text-2xl">{g.nombre}</h2>
          <ul className="divide-y divide-linea">
            {g.filas.map((f) => (
              <li key={f.varianteId} className={`grid grid-cols-[3rem_1fr_auto] items-center gap-x-3 gap-y-2 py-2 sm:grid-cols-[3rem_1fr_9rem_9rem_auto] ${cant[f.varianteId] ? "bg-vidrio" : ""}`}>
                <span className="relative aspect-5/6 overflow-hidden rounded bg-vidrio">{f.imagen && <Image src={f.imagen} alt="" fill sizes="96px" className="foto object-cover" />}</span>
                <span className="min-w-0"><Link href={`/producto/${f.slug}`} className="font-semibold hover:text-magenta">{f.nombre}{f.version && `, ${f.version}`}</Link><span className="block text-sm text-humo">{[medidas(f), f.piezasCaja ? `caja de ${f.piezasCaja}` : "piezas por confirmar"].filter(Boolean).join(" · ")}</span></span>
                <span className="col-start-2 row-start-2 text-sm font-semibold sm:col-start-auto sm:row-start-auto">{f.precioCentavos != null ? `${pesos(f.precioCentavos)} / pza` : "Por cotizar"}</span>
                <span className={`col-span-2 col-start-2 row-start-3 sm:col-span-1 sm:col-start-auto sm:row-start-auto ${f.colores.length ? "" : "hidden sm:block"}`}>{f.colores.length > 0 && <select aria-label={`Color de ${f.nombre}`} className="campo-chico" value={color[f.varianteId] ?? "Surtido"} onChange={(e) => setColor({ ...color, [f.varianteId]: e.target.value })}>{["Surtido", ...f.colores].map((c) => <option key={c}>{c}</option>)}</select>}</span>
                <span className="col-start-3 row-start-1 sm:col-start-auto sm:row-start-auto"><input inputMode="numeric" placeholder="0" aria-label={`Cajas de ${f.nombre} ${f.version}`} value={cant[f.varianteId] || ""} onChange={(e) => { setAviso(""); setCant({ ...cant, [f.varianteId]: Math.min(MAX_CAJAS, Number(e.target.value.replace(/\D/g, "")) || 0) }); }} className="campo w-18 text-center font-semibold tabular-nums" /></span>
              </li>
            ))}
          </ul>
        </section>
      ))}
      {!visibles.length && <p className="mt-8 text-lg">Nada coincide con “{q}”.</p>}
      <div className="sticky bottom-0 z-20 -mx-4 mt-8 flex min-h-20 flex-wrap items-center gap-x-5 gap-y-2 border-t border-linea bg-white px-4 py-3 pr-22" role="status">
        <button className="boton" disabled={!total} onClick={guardar}>{total ? `Agregar ${total} ${total === 1 ? "caja" : "cajas"}` : "Agregar al pedido"}</button>
        {aviso && <p>{aviso} <Link className="enlace" href="/carrito">Ver mi pedido</Link></p>}
      </div>
    </>
  );
}
