"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { COLOR_HEX, medidas } from "@/lib/catalogo";
import { pesos, precioPieza, type VariantePrecio } from "@/lib/precio";
import { Cantidad, useCarrito } from "./carrito";
import { Escala } from "./escala";

type V = VariantePrecio & { id: string; clave: string; nombre: string; diametroCm: number | null; alturaCm: number | null; disponible: boolean; imagen: string | null };
type P = { slug: string; nombre: string; forma: string | null; descripcion: string; imagenes: string[]; colores: string[]; variantes: V[] };

export function SelectorProducto({ p, whats }: { p: P; whats: string }) {
  const { agregar } = useCarrito();
  const primera = p.variantes.find((v) => v.disponible && v.alturaCm) ?? p.variantes.find((v) => v.disponible) ?? p.variantes[0];
  const [id, setId] = useState(primera.id);
  const [foto, setFoto] = useState((p.forma === "pecera" && primera.imagen) || (p.imagenes[0] ?? ""));
  const [color, setColor] = useState(p.colores.length ? (p.colores.length === 1 ? p.colores[0] : "Surtido") : null);
  const [cajas, setCajas] = useState(1);
  const [agregado, setAgregado] = useState("");
  const v = p.variantes.find((x) => x.id === id)!;
  const unidad = precioPieza(v, cajas);
  const elegir = (nid: string) => {
    setId(nid); setAgregado("");
    const im = p.variantes.find((x) => x.id === nid)?.imagen;
    if (im) setFoto(im);
  };
  const varias = p.variantes.length > 1;

  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
      <div>
        <div className="relative aspect-5/6 max-h-[44rem] w-full overflow-hidden rounded-2xl bg-vidrio">
          {foto && <Image src={foto} alt={p.nombre} fill priority sizes="(max-width: 1024px) 100vw, 620px" className="foto object-contain" />}
        </div>
        {p.imagenes.length > 1 && (
          <div className="mt-3 flex gap-3">
            {p.imagenes.map((im, i) => (
              <button key={im} onClick={() => setFoto(im)} aria-label={`Ver foto ${i + 1}`} aria-pressed={foto === im} className={`relative aspect-5/6 w-20 overflow-hidden rounded-lg bg-vidrio ring-2 ${foto === im ? "ring-magenta" : "ring-transparent hover:ring-linea"}`}>
                <Image src={im} alt="" fill sizes="96px" className="foto object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      <div>
        <h1 className="text-3xl sm:text-4xl">{p.nombre}</h1>
        <p className="mt-3 max-w-prose text-lg text-humo">{p.descripcion}</p>

        {p.forma && varias && (
          <div className="mt-6 rounded-2xl border border-linea p-4">
            <p className="mb-2 text-sm font-semibold">Medidas a escala, en centímetros</p>
            <Escala forma={p.forma} piezas={p.variantes} elegida={id} onElegir={elegir} />
          </div>
        )}

        {varias && (
          <fieldset className="mt-6">
            <legend className="etiqueta">Medida o versión</legend>
            <div className="flex flex-wrap gap-2">
              {p.variantes.map((x) => (
                <label key={x.id} className={`ficha has-focus-visible:outline-3 has-focus-visible:outline-cian ${x.id === id ? "ficha-activa" : ""} ${x.disponible ? "cursor-pointer" : "line-through opacity-50"}`}>
                  <input type="radio" name="variante" className="sr-only" checked={x.id === id} disabled={!x.disponible} onChange={() => elegir(x.id)} />{x.nombre}
                </label>
              ))}
            </div>
          </fieldset>
        )}

        {p.colores.length > 0 && (
          <fieldset className="mt-6">
            <legend className="etiqueta">Color</legend>
            <div className="flex flex-wrap gap-2">
              {[...p.colores, "Surtido"].map((c) => (
                <label key={c} className={`ficha cursor-pointer has-focus-visible:outline-3 has-focus-visible:outline-cian ${c === color ? "ficha-activa" : ""}`}>
                  <input type="radio" name="color" className="sr-only" checked={c === color} onChange={() => { setColor(c); setAgregado(""); }} />
                  {COLOR_HEX[c] && <span className="size-4 rounded-full ring-1 ring-white" style={{ background: COLOR_HEX[c] }} />}{c}
                </label>
              ))}
            </div>
            <p className="mt-2 text-sm text-humo">¿Buscas otro color? Escríbelo en las notas de tu pedido.</p>
          </fieldset>
        )}

        <dl className="mt-6 grid grid-cols-2 gap-x-6 border-y border-linea py-4">
          <div><dt className="text-sm text-humo">Diámetro × altura</dt><dd className="font-semibold">{medidas(v) ?? "Se confirma al cotizar"}</dd></div>
          <div><dt className="text-sm text-humo">Piezas por caja</dt><dd className="font-semibold">{v.piezasCaja ?? "Se confirma al cotizar"}</dd></div>
        </dl>

        <div className="mt-5" aria-live="polite">
          {unidad != null ? (
            <>
              <p className="font-titulo text-3xl font-extrabold">{pesos(unidad)} <span className="text-base font-medium text-humo">por pieza, IVA incluido</span></p>
              {v.piezasCaja && <p className="mt-1 text-humo">{pesos(unidad * v.piezasCaja)} por caja de {v.piezasCaja}</p>}
              {v.volCentavos != null && v.volDesdeCajas != null && <p className="mt-1 font-semibold text-magenta">{pesos(v.volCentavos)} por pieza desde {v.volDesdeCajas} cajas</p>}
            </>
          ) : (
            <><p className="font-titulo text-2xl font-extrabold">Precio con tu cotización</p><p className="mt-1 text-humo">Agrégalo a tu pedido y te enviamos precio y flete. No pagas nada hasta aprobarlo.</p></>
          )}
        </div>

        {v.disponible ? (
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Cantidad valor={cajas} onChange={(n) => { setCajas(n); setAgregado(""); }} nombre={p.nombre} />
            <button className="boton grow sm:grow-0" onClick={() => {
              agregar([{ varianteId: v.id, slug: p.slug, nombre: p.nombre, detalle: varias ? v.nombre : medidas(v) ?? "", imagen: v.imagen ?? p.imagenes[0] ?? "", color, cajas, piezasCaja: v.piezasCaja, precioCentavos: v.precioCentavos, volCentavos: v.volCentavos, volDesdeCajas: v.volDesdeCajas }]);
              setAgregado(`${cajas} ${cajas === 1 ? "caja agregada" : "cajas agregadas"}.`);
            }}>Agregar {cajas} {cajas === 1 ? "caja" : "cajas"} al pedido</button>
          </div>
        ) : <p className="mt-6 font-semibold">Agotado por ahora.</p>}
        <p className="mt-3 min-h-7" role="status">{agregado && <>{agregado} <Link href="/carrito" className="enlace">Ver mi pedido</Link></>}</p>
        <a className="enlace mt-2 inline-block" href={whats} target="_blank" rel="noopener">Preguntar por WhatsApp sobre este producto</a>
      </div>
    </div>
  );
}
