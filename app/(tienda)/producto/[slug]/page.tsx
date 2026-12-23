import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import { SelectorProducto } from "@/components/selector-producto";
import { nombreCompleto, precioDesde, Tarjeta } from "@/components/tarjeta";
import { leerAjustes, SITIO, urlWhats } from "@/lib/ajustes";
import { CATEGORIAS, nombreDe } from "@/lib/catalogo";
import { db } from "@/lib/db";

const buscar = cache((slug: string) => db.producto.findFirst({ where: { slug, activo: true }, include: { variantes: { orderBy: { orden: "asc" } } } }));
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await buscar((await params).slug);
  if (!p) return {};
  return { title: `${nombreCompleto(p)} de vidrio por caja`, description: p.descripcion, alternates: { canonical: `/producto/${p.slug}` }, openGraph: { images: p.imagenes.slice(0, 1) } };
}

export default async function PaginaProducto({ params }: Props) {
  const p = await buscar((await params).slug);
  if (!p || !p.variantes.length) notFound();
  const [a, parecidos] = await Promise.all([
    leerAjustes(),
    db.producto.findMany({ where: { activo: true, categoria: p.categoria, id: { not: p.id } }, include: { variantes: { orderBy: { orden: "asc" } } }, orderBy: { orden: "asc" } }),
  ]);
  const nombre = nombreCompleto(p), desde = precioDesde(p.variantes), url = `${SITIO}/producto/${p.slug}`;
  // Primero los del mismo tamaño o acabado.
  const cerca = (x: (typeof parecidos)[number]) => Number(x.tamano === p.tamano) + Number(x.acabado === p.acabado);
  const relacionados = parecidos.sort((x, y) => cerca(y) - cerca(x)).slice(0, 4);
  const ld = {
    "@context": "https://schema.org", "@type": "Product", name: nombre, description: p.descripcion, image: p.imagenes.map((i) => SITIO + i), url,
    ...(desde != null && { offers: { "@type": "AggregateOffer", priceCurrency: "MXN", lowPrice: (desde / 100).toFixed(2), offerCount: p.variantes.length } }),
  };
  const { slug, forma, descripcion, imagenes, colores } = p;
  return (
    <div className="marco pt-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <nav aria-label="Ruta" className="mb-5 text-sm text-humo"><Link className="hover:text-magenta" href="/catalogo">Catálogo</Link> / <Link className="hover:text-magenta" href={`/catalogo?categoria=${p.categoria}`}>{nombreDe(CATEGORIAS, p.categoria)}</Link> / {nombre}</nav>
      <SelectorProducto key={p.id} whats={urlWhats(a.whatsapp, `Hola, tengo una pregunta sobre ${nombre}: ${url}`)}
        p={{ slug, nombre, forma, descripcion, imagenes, colores, variantes: p.variantes.map(({ id, clave, nombre, diametroCm, alturaCm, disponible, imagen, piezasCaja, precioCentavos, volCentavos, volDesdeCajas }) => ({ id, clave, nombre, diametroCm, alturaCm, disponible, imagen, piezasCaja, precioCentavos, volCentavos, volDesdeCajas })) }} />
      <section className="mt-14 grid gap-6 rounded-2xl bg-vidrio p-6 sm:grid-cols-2 sm:p-8">
        <div><h2 className="text-lg">Envío</h2><p className="mt-1 text-humo">{a.envios}</p></div>
        <div><h2 className="text-lg">Si algo llega roto</h2><p className="mt-1 text-humo">{a.roturas}</p></div>
      </section>
      {relacionados.length > 0 && <section className="mt-16"><h2 className="text-2xl sm:text-3xl">Más en {nombreDe(CATEGORIAS, p.categoria).toLowerCase()}</h2><div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-4">{relacionados.map((x) => <Tarjeta key={x.id} p={x} />)}</div></section>}
    </div>
  );
}
