import Image from "next/image";
import Link from "next/link";
import { EscalaInicio } from "@/components/escala-inicio";
import { Tarjeta } from "@/components/tarjeta";
import { leerAjustes, SITIO, TELEFONOS, urlWhats } from "@/lib/ajustes";
import { CATEGORIAS, USOS } from "@/lib/catalogo";
import { db } from "@/lib/db";

export default async function Inicio() {
  const [a, destacados, cilindro] = await Promise.all([
    leerAjustes(),
    db.producto.findMany({ where: { activo: true, destacado: true, forma: null }, include: { variantes: { orderBy: { orden: "asc" } } }, orderBy: { orden: "asc" }, take: 8 }),
    db.producto.findFirst({ where: { activo: true, forma: "cilindro", slug: "cilindro-5-pulgadas" }, include: { variantes: { orderBy: { orden: "asc" } } } }),
  ]);
  const ld = { "@context": "https://schema.org", "@type": "Store", name: "Vidriera Mexicana MG", url: SITIO, image: `${SITIO}/marca/pasteles-flores.webp`, telephone: TELEFONOS.map((t) => `+52${t.tel}`), email: a.correo, address: { "@type": "PostalAddress", streetAddress: "Encino 4640, Col. Valles de la Silla", addressLocality: "Guadalupe", addressRegion: "Nuevo León", addressCountry: "MX" } };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <section className="relative overflow-hidden bg-vidrio">
        <svg className="absolute inset-y-0 right-0 hidden h-full w-[62%] lg:block" viewBox="0 0 800 600" preserveAspectRatio="none" aria-hidden>
          <path d="M60 600 L150 130 Q480 330 800 300 V600Z" fill="#22a9e6" opacity=".34" />
          <path d="M330 0 Q560 250 800 270 V300 Q480 330 293 205 Z" fill="#b5146c" opacity=".3" />
          <path d="M293 205 Q480 330 800 300 V600 H230 Z" fill="#584a9d" opacity=".2" />
          <path d="M560 40 Q700 240 800 260 V270 Q640 262 545 165 Z" fill="#f2a72c" opacity=".75" />
        </svg>
        <div className="marco relative grid items-end gap-8 pt-10 lg:grid-cols-[1fr_1.1fr] lg:pt-16">
          <div className="pb-2 lg:pb-20">
            <h1 className="text-[2.6rem] leading-[1.02] sm:text-6xl">Vidrio para tu florería, por caja.</h1>
            <p className="mt-5 max-w-lg text-lg text-humo">Floreros, cilindros, peceras y copas desde Guadalupe, Nuevo León. Arma tu pedido en línea y te confirmamos precio y flete antes de que pagues.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/catalogo" className="boton">Ver catálogo</Link>
              <Link href="/pedido-rapido" className="boton-linea">Hacer pedido rápido</Link>
            </div>
          </div>
          <div className="relative flex h-64 items-end justify-center sm:h-96 lg:h-[34rem]" aria-hidden>
            {([["azul", 738, 1149, "h-[74%] -mr-[7%]", 0], ["rojo-alto", 500, 1100, "h-full -mr-[3%] z-10", 90], ["ambar", 548, 886, "h-[66%] -mr-[4%]", 180], ["greta", 385, 582, "h-[48%] z-10", 270]] as const).map(([n, w, h, c, d]) => (
              <Image key={n} src={`/marca/${n}.webp`} alt="" width={w} height={h} priority sizes="(max-width: 640px) 40vw, 340px" className={`florero w-auto object-contain object-bottom ${c}`} style={{ mixBlendMode: "multiply", animationDelay: `${d}ms` }} />
            ))}
          </div>
        </div>
      </section>

      <section className="marco pt-16">
        <h2 className="text-3xl sm:text-4xl">Elige por tipo de pieza</h2>
        <ul className="mt-7 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {CATEGORIAS.map((c, i) => (
            <li key={c.slug} className={i === 0 ? "col-span-2" : ""}>
              <Link href={`/catalogo?categoria=${c.slug}`} className={`group flex h-full overflow-hidden rounded-2xl bg-vidrio transition-colors hover:bg-vidrio2 ${i === 0 ? "flex-row items-stretch" : "flex-col"}`}>
                <span className={`relative block ${i === 0 ? "order-2 w-1/2" : "h-40 sm:h-52"}`}>
                  <Image src={c.imagen} alt="" fill sizes="(max-width: 640px) 50vw, 320px" className="foto object-contain p-3" />
                </span>
                <span className={`block p-4 sm:p-5 ${i === 0 ? "w-1/2 self-end" : "mt-auto"}`}>
                  <span className={`block font-titulo font-extrabold group-hover:text-magenta ${i === 0 ? "text-2xl sm:text-3xl" : "text-xl"}`}>{c.nombre}</span>
                  <span className="mt-1 block text-sm text-humo">{c.texto}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-7 flex flex-wrap items-center gap-2">
          <span className="mr-1 font-semibold">O por uso:</span>
          {USOS.map((u) => <Link key={u.slug} href={`/catalogo?uso=${u.slug}`} className="ficha">{u.nombre}</Link>)}
        </div>
      </section>

      {cilindro && <EscalaInicio slug={cilindro.slug} variantes={cilindro.variantes.map(({ id, nombre, diametroCm, alturaCm }) => ({ id, nombre, diametroCm, alturaCm }))} />}

      <section className="marco pt-20">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="text-3xl sm:text-4xl">Del catálogo 2026</h2>
          <Link href="/catalogo" className="enlace">Ver todos los productos</Link>
        </div>
        <div className="mt-7 grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-4">{destacados.map((p) => <Tarjeta key={p.id} p={p} />)}</div>
      </section>

      <section className="mt-20 grid bg-[#f7efe9] lg:grid-cols-2">
        <div className="relative min-h-80 lg:min-h-[32rem]"><Image src="/marca/pasteles-flores.webp" alt="Floreros en tonos pastel con flores blancas" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" /></div>
        <div className="flex flex-col justify-center px-6 py-12 sm:px-12 lg:px-16">
          <h2 className="text-3xl sm:text-4xl">También en blanco y tonos pastel</h2>
          <p className="mt-4 max-w-md text-lg text-humo">Rosa, durazno, amarillo, verde, azul y blanco sobre las formas del catálogo. Dinos qué pieza, qué tono y cuántas cajas necesitas.</p>
          <a className="boton-whats mt-7 self-start" target="_blank" rel="noopener" href={urlWhats(a.whatsapp, "Hola, me interesan los floreros en blanco o tonos pastel. Necesito: ")}>Cotizar color por WhatsApp</a>
        </div>
      </section>

      <section className="marco pt-20">
        <h2 className="text-3xl sm:text-4xl">Cómo se compra</h2>
        <ol className="mt-7 grid gap-8 md:grid-cols-3">
          {[["Arma tu pedido", "Elige piezas y cajas. No necesitas crear una cuenta."], ["Recibe tu total", "Revisamos existencias y cotizamos el flete a tu código postal. Lo ves en la página de tu pedido."], ["Paga y recibe", "Si el total te conviene, pagas y preparamos tus cajas. También puedes recoger en Guadalupe."]].map(([t, d], i) => (
            <li key={t} className="border-t-4 pt-4" style={{ borderColor: ["#22a9e6", "#b5146c", "#f2a72c"][i] }}><h3 className="text-xl">{i + 1}. {t}</h3><p className="mt-2 text-humo">{d}</p></li>
          ))}
        </ol>
        <p className="mt-8"><Link className="enlace" href="/envios">Envíos, pagos y piezas rotas</Link></p>
      </section>
    </>
  );
}
