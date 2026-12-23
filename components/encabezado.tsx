"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CATEGORIAS } from "@/lib/catalogo";
import { useCarrito } from "./carrito";

function Buscar({ id }: { id: string }) {
  return (
    <form action="/catalogo" role="search" className="relative w-full">
      <label htmlFor={id} className="sr-only">Buscar en el catálogo</label>
      <input id={id} name="q" type="search" placeholder="Busca cilindro, pecera, violetero…" className="min-h-11 w-full rounded-full border border-linea bg-vidrio py-2 pl-5 pr-12 text-base placeholder:text-humo" />
      <button className="absolute right-0 top-0 grid size-11 place-items-center" aria-label="Buscar">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>
      </button>
    </form>
  );
}

export function Encabezado({ aviso }: { aviso: string }) {
  const { lineas, listo } = useCarrito();
  const [abierto, setAbierto] = useState(false);
  const ruta = usePathname();
  useEffect(() => setAbierto(false), [ruta]);
  const cajas = lineas.reduce((n, l) => n + l.cajas, 0);

  return (
    <header className="sticky top-0 z-40 border-b border-linea bg-white">
      <a href="#contenido" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:p-3">Ir al contenido</a>
      {aviso && <p className="bg-tinta px-4 py-1.5 text-center text-sm text-white">{aviso}</p>}
      <div className="marco flex items-center gap-3 py-2.5 lg:gap-6">
        <button className="-ml-2 grid size-11 place-items-center lg:hidden" onClick={() => setAbierto(!abierto)} aria-expanded={abierto} aria-controls="menu-movil" aria-label={abierto ? "Cerrar menú" : "Abrir menú"}>
          <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>{abierto ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}</svg>
        </button>
        <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label="Vidriera Mexicana MG, inicio">
          <Image src="/marca/emblema.png" alt="" width={46} height={40} priority />
          <span className="font-titulo text-[1.05rem] font-extrabold leading-[1.05] tracking-tight">Vidriera<br />Mexicana MG</span>
        </Link>
        <div className="mx-auto hidden w-full max-w-xl lg:block"><Buscar id="buscar" /></div>
        <Link href="/pedido-rapido" className="hidden shrink-0 font-semibold hover:text-magenta lg:block">Pedido rápido</Link>
        <Link href="/carrito" className="ml-auto flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-tinta px-4 font-semibold text-white hover:bg-violeta lg:ml-0">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden><path d="M3 8l9-5 9 5v9l-9 5-9-5zM3 8l9 5 9-5M12 13v9" /></svg>
          Pedido<span className="tabular-nums" aria-live="polite">{listo && cajas > 0 ? cajas : ""}<span className="sr-only"> cajas</span></span>
        </Link>
      </div>
      <nav aria-label="Categorías" className="hidden border-t border-linea lg:block">
        <ul className="marco flex justify-between">
          <li><Link className="block py-2.5 text-[.95rem] font-medium hover:text-magenta" href="/catalogo">Todo el catálogo</Link></li>
          {CATEGORIAS.map((c) => <li key={c.slug}><Link className="block py-2.5 text-[.95rem] font-medium hover:text-magenta" href={`/catalogo?categoria=${c.slug}`}>{c.nombre}</Link></li>)}
          <li><Link className="block py-2.5 text-[.95rem] font-medium hover:text-magenta" href="/envios">Envíos</Link></li>
          <li><Link className="block py-2.5 text-[.95rem] font-medium hover:text-magenta" href="/contacto">Contacto</Link></li>
        </ul>
      </nav>
      {abierto && (
        <nav id="menu-movil" aria-label="Menú" className="max-h-[calc(100dvh-7rem)] overflow-y-auto border-t border-linea px-4 pb-6 pt-4 lg:hidden" onClick={(e) => { if ((e.target as HTMLElement).closest("a")) setAbierto(false); }}>
          <Buscar id="buscar-movil" />
          <ul className="mt-3 divide-y divide-linea">
            {[["/catalogo", "Todo el catálogo"], ...CATEGORIAS.map((c) => [`/catalogo?categoria=${c.slug}`, c.nombre]), ["/pedido-rapido", "Pedido rápido"], ["/envios", "Envíos"], ["/contacto", "Contacto"]].map(([h, t]) => (
              <li key={h}><Link href={h} className="block py-3 text-lg font-semibold">{t}</Link></li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
