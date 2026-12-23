import type { Metadata } from "next";
import Image from "next/image";
import { leerAjustes, TELEFONOS, telBonito, urlWhats } from "@/lib/ajustes";

export const metadata: Metadata = { title: "Contacto", alternates: { canonical: "/contacto" } };
export default async function Contacto() {
  const a = await leerAjustes();
  return (
    <div className="marco grid gap-10 pt-10 lg:grid-cols-2">
      <div>
        <h1 className="text-4xl sm:text-5xl">Contacto</h1>
        <p className="mt-3 text-lg text-humo">Escríbenos qué piezas necesitas y para cuándo.</p>
        <a className="boton-whats mt-6" href={urlWhats(a.whatsapp, "Hola, quiero información sobre sus productos de vidrio.")} target="_blank" rel="noopener">Escribir por WhatsApp</a>
        <h2 className="mt-10 text-xl">Teléfonos de ventas</h2>
        <ul className="mt-2 divide-y divide-linea border-y border-linea">{TELEFONOS.map((t) => <li key={t.tel} className="flex flex-wrap items-center justify-between gap-x-4 py-3"><span>{t.nombre}</span><a className="enlace tabular-nums" href={`tel:+52${t.tel}`}>{telBonito(t.tel)}</a></li>)}</ul>
        <h2 className="mt-8 text-xl">Correo</h2><a className="enlace" href={`mailto:${a.correo}`}>{a.correo}</a>
        <h2 className="mt-8 text-xl">Dirección</h2><p>{a.direccion}</p>{a.horario && <p>{a.horario}</p>}
        <a className="enlace mt-1 inline-block" target="_blank" rel="noopener" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(a.direccion)}`}>Cómo llegar</a>
      </div>
      <div className="relative min-h-80 overflow-hidden rounded-2xl"><Image src="/marca/color.webp" alt="Floreros y peceras de vidrio en varios colores" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" /></div>
    </div>
  );
}
