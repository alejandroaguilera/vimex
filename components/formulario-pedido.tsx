"use client";
import Image from "next/image";
import Link from "next/link";
import { startTransition, useActionState, useEffect, useRef, useState } from "react";
import { ESTADOS_MX } from "@/lib/catalogo";
import { crearPedido } from "@/lib/pedido";
import { importe, pesos } from "@/lib/precio";
import { Cantidad, conPrecio, llaveDe, useCarrito } from "./carrito";

function Campo({ n, etiqueta, error, opcional, ...p }: { n: string; etiqueta: string; error?: string; opcional?: boolean } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="etiqueta" htmlFor={n}>{etiqueta}{opcional && <span className="font-normal text-humo"> (opcional)</span>}</label>
      <input id={n} name={n} className={`campo ${error ? "border-2 border-[#b3261e]" : ""}`} aria-invalid={!!error} aria-describedby={error ? `${n}-e` : undefined} {...p} />
      {error && <p id={`${n}-e`} className="mt-1 text-sm font-medium text-[#b3261e]">{error}</p>}
    </div>
  );
}

export function FormularioPedido() {
  const { lineas, listo, cambiar, refrescar } = useCarrito();
  const [res, enviar, enviando] = useActionState(crearPedido, null);
  const [entrega, setEntrega] = useState("ENVIO");
  const [factura, setFactura] = useState(false);
  const [retirados, setRetirados] = useState<string[]>([]);
  const form = useRef<HTMLFormElement>(null);
  const e = res?.campos ?? {};

  useEffect(() => { refrescar().then(setRetirados).catch(() => {}); }, [refrescar]);
  useEffect(() => { if (res?.campos) form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus(); }, [res]);

  if (!listo) return <div className="h-96" />;
  if (!lineas.length) return (
    <div className="mt-6 rounded-2xl bg-vidrio p-8">
      {retirados.length > 0 && <p className="mb-3 font-semibold">Ya no está disponible: {retirados.join(", ")}.</p>}
      <p className="text-lg font-semibold">Todavía no agregas cajas.</p>
      <div className="mt-5 flex flex-wrap gap-3"><Link href="/catalogo" className="boton">Ver catálogo</Link><Link href="/pedido-rapido" className="boton-linea">Hacer pedido rápido</Link></div>
    </div>
  );
  const t = conPrecio(lineas);
  return (
    // onSubmit (y no action) para que React no borre lo escrito si hay un error.
    <form ref={form} noValidate className="mt-6 grid items-start gap-10 lg:grid-cols-[1.35fr_1fr]" onSubmit={(ev) => { ev.preventDefault(); const fd = new FormData(ev.currentTarget); startTransition(() => enviar(fd)); }}>
      <div>
        {retirados.length > 0 && <p className="mb-4 rounded-lg bg-vidrio p-3 font-semibold">Quitamos de tu pedido lo que ya no está disponible: {retirados.join(", ")}.</p>}
        <ul className="divide-y divide-linea border-y border-linea">
          {t.items.map((l) => {
            const k = llaveDe(l), imp = importe({ cajas: l.cajas, piezasCaja: l.piezasCaja, precioCentavos: l.unitario });
            return (
              <li key={k} className="grid grid-cols-[4.5rem_1fr] gap-4 py-4 sm:grid-cols-[5.5rem_1fr]">
                <Link href={`/producto/${l.slug}`} className="relative aspect-5/6 overflow-hidden rounded-lg bg-vidrio">{l.imagen && <Image src={l.imagen} alt="" fill sizes="96px" className="foto object-cover" />}</Link>
                <div className="min-w-0">
                  <div className="flex justify-between gap-3">
                    <Link href={`/producto/${l.slug}`} className="font-semibold hover:text-magenta">{l.nombre}</Link>
                    <span className="shrink-0 font-semibold tabular-nums">{imp != null ? pesos(imp) : "Por cotizar"}</span>
                  </div>
                  <p className="text-sm text-humo">{[l.detalle, l.color && `Color: ${l.color}`, l.piezasCaja && `${l.piezasCaja * l.cajas} piezas`, l.unitario != null && `${pesos(l.unitario)} por pieza`].filter(Boolean).join(" · ")}</p>
                  <div className="mt-2.5 flex items-center gap-4"><Cantidad valor={l.cajas} onChange={(n) => cambiar(k, n)} nombre={l.nombre} /><button type="button" className="min-h-11 text-sm font-semibold underline underline-offset-4" onClick={() => cambiar(k, 0)}>Quitar<span className="sr-only"> {l.nombre}</span></button></div>
                </div>
              </li>
            );
          })}
        </ul>
        <Link href="/catalogo" className="enlace mt-4 inline-block">Agregar más piezas</Link>
      </div>

      <div className="rounded-2xl bg-vidrio p-5 sm:p-7">
        <dl className="space-y-1.5">
          <div className="flex justify-between"><dt>Cajas</dt><dd className="font-semibold tabular-nums">{t.cajas}</dd></div>
          {t.subtotal > 0 && <div className="flex justify-between"><dt>{t.completo ? "Subtotal con IVA" : "Subtotal de piezas con precio"}</dt><dd className="font-semibold tabular-nums">{pesos(t.subtotal)}</dd></div>}
          {t.porCotizar > 0 && <div className="flex justify-between"><dt>Piezas por cotizar</dt><dd className="font-semibold tabular-nums">{t.porCotizar}</dd></div>}
          <div className="flex justify-between"><dt>Flete</dt><dd className="font-semibold">{entrega === "RECOGER" ? "Sin costo" : "Por cotizar"}</dd></div>
        </dl>
        <p className="mt-4 border-t border-linea pt-4 text-humo">Enviar el pedido no te compromete a pagar. Te confirmamos el total y decides.</p>

        <div className="mt-6 space-y-4">
          <Campo n="nombre" etiqueta="Tu nombre" autoComplete="name" error={e.nombre} />
          <Campo n="telefono" etiqueta="WhatsApp, 10 dígitos" type="tel" inputMode="tel" autoComplete="tel-national" error={e.telefono} />
          <Campo n="correo" etiqueta="Correo" type="email" autoComplete="email" opcional error={e.correo} />
          <Campo n="negocio" etiqueta="Nombre de tu negocio" autoComplete="organization" opcional error={e.negocio} />
          <fieldset>
            <legend className="etiqueta">Cómo lo quieres recibir</legend>
            <div className="grid grid-cols-2 gap-2">
              {[["ENVIO", "Envío"], ["RECOGER", "Recoger en Guadalupe"]].map(([v, tx]) => (
                <label key={v} className={`flex min-h-12 cursor-pointer items-center justify-center rounded-lg border-2 bg-white px-3 py-2 text-center font-semibold leading-tight has-focus-visible:outline-3 has-focus-visible:outline-cian ${entrega === v ? "border-magenta text-magenta" : "border-linea"}`}>
                  <input type="radio" name="entrega" value={v} className="sr-only" checked={entrega === v} onChange={() => setEntrega(v)} />{tx}
                </label>
              ))}
            </div>
          </fieldset>
          {entrega === "ENVIO" && (
            <>
              <div className="grid grid-cols-[7rem_1fr] gap-3">
                <Campo n="cp" etiqueta="C.P." inputMode="numeric" maxLength={5} autoComplete="postal-code" error={e.cp} />
                <div>
                  <label className="etiqueta" htmlFor="estadoMx">Estado</label>
                  <select id="estadoMx" name="estadoMx" defaultValue="" autoComplete="address-level1" aria-invalid={!!e.estadoMx} className={`campo ${e.estadoMx ? "border-2 border-[#b3261e]" : ""}`}><option value="" disabled>Elige</option>{ESTADOS_MX.map((x) => <option key={x}>{x}</option>)}</select>
                  {e.estadoMx && <p className="mt-1 text-sm font-medium text-[#b3261e]">{e.estadoMx}</p>}
                </div>
              </div>
              <Campo n="ciudad" etiqueta="Ciudad o municipio" autoComplete="address-level2" error={e.ciudad} />
              <Campo n="direccion" etiqueta="Calle, número y colonia" autoComplete="street-address" opcional error={e.direccion} />
            </>
          )}
          <label className="flex min-h-11 items-center gap-3 font-semibold"><input type="checkbox" name="factura" className="size-5 accent-magenta" checked={factura} onChange={(x) => setFactura(x.target.checked)} />Necesito factura</label>
          {factura && <Campo n="rfc" etiqueta="RFC" maxLength={13} opcional error={e.rfc} />}
          <div><label className="etiqueta" htmlFor="notas">Notas <span className="font-normal text-humo">(opcional)</span></label><textarea id="notas" name="notas" rows={3} maxLength={1000} className="campo" placeholder="Otros colores, fecha en que lo necesitas…" /></div>
          <div className="hidden" aria-hidden><input name="sitio_web" tabIndex={-1} autoComplete="off" /></div>
          <input type="hidden" name="lineas" value={JSON.stringify(lineas.map(({ varianteId, color, cajas }) => ({ varianteId, color, cajas })))} />
          {res?.error && <p role="alert" className="rounded-lg bg-[#fbe9e7] p-3 font-medium text-[#8c1d18]">{res.error}</p>}
          <button className="boton w-full" disabled={enviando}>{enviando ? "Enviando…" : "Enviar pedido"}</button>
          <p className="text-sm text-humo">Usamos tus datos para cotizar y entregar tu pedido. Consulta el <Link href="/privacidad" className="underline">aviso de privacidad</Link>.</p>
        </div>
      </div>
    </form>
  );
}
