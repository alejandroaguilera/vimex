import type { Metadata } from "next";
import Link from "next/link";
import { Tarjeta, nombreCompleto, type ProductoV } from "@/components/tarjeta";
import { ACABADOS, ALTURAS, CATEGORIAS, nombreDe, normaliza, USOS } from "@/lib/catalogo";
import { db } from "@/lib/db";

type SP = Promise<Record<string, string | string[] | undefined>>;
const GRUPOS = [
  { clave: "categoria", titulo: "Tipo", opciones: CATEGORIAS },
  { clave: "uso", titulo: "Uso", opciones: USOS },
  { clave: "acabado", titulo: "Acabado", opciones: ACABADOS },
  { clave: "altura", titulo: "Altura", opciones: ALTURAS },
] as const;
type Filtros = Partial<Record<(typeof GRUPOS)[number]["clave"] | "q", string>>;

const leer = async (sp: SP): Promise<Filtros> => Object.fromEntries(Object.entries(await sp).flatMap(([k, v]) => { const x = Array.isArray(v) ? v[0] : v; return x && (k === "q" || GRUPOS.some((g) => g.clave === k)) ? [[k, x.slice(0, 80)]] : []; }));
const liga = (f: Filtros) => { const s = new URLSearchParams(f as Record<string, string>).toString(); return s ? `/catalogo?${s}` : "/catalogo"; };

function pasa(p: ProductoV, f: Filtros) {
  if (f.categoria && p.categoria !== f.categoria) return false;
  if (f.uso && !p.usos.includes(f.uso)) return false;
  if (f.acabado && p.acabado !== f.acabado) return false;
  if (f.altura) { const a = ALTURAS.find((x) => x.slug === f.altura); if (a && !p.variantes.some((v) => v.alturaCm != null && v.alturaCm >= a.min && v.alturaCm <= a.max)) return false; }
  if (f.q) {
    const texto = normaliza([nombreCompleto(p), p.descripcion, nombreDe(CATEGORIAS, p.categoria), nombreDe(ACABADOS, p.acabado), ...p.colores, ...p.usos, ...p.variantes.flatMap((v) => [v.nombre, v.clave])].join(" "));
    // Singular y plural encuentran lo mismo: "peceras" -> "pecera".
    if (!normaliza(f.q).split(/\s+/).filter(Boolean).every((t) => texto.includes(t.length > 4 ? t.replace(/(es|s)$/, "") : t))) return false;
  }
  return true;
}

export async function generateMetadata({ searchParams }: { searchParams: SP }): Promise<Metadata> {
  const f = await leer(searchParams);
  const c = CATEGORIAS.find((x) => x.slug === f.categoria);
  return { title: c ? `${c.nombre} de vidrio por caja` : "Catálogo de vidrio por caja", description: c?.texto, alternates: { canonical: c ? `/catalogo?categoria=${c.slug}` : "/catalogo" } };
}

export default async function Catalogo({ searchParams }: { searchParams: SP }) {
  const f = await leer(searchParams);
  const todos = await db.producto.findMany({ where: { activo: true }, include: { variantes: { orderBy: { orden: "asc" } } }, orderBy: { orden: "asc" } });
  const lista = todos.filter((p) => pasa(p, f));
  const cat = CATEGORIAS.find((c) => c.slug === f.categoria);
  const activos = Object.keys(f).length;
  const filtros = GRUPOS.map((g) => {
    const ops = g.opciones.map((o) => ({ ...o, n: todos.filter((p) => pasa(p, { ...f, [g.clave]: o.slug })).length })).filter((o) => o.n > 0 || f[g.clave] === o.slug);
    if (!ops.length) return null;
    return (
      <div key={g.clave} className="border-b border-linea py-4">
        <h2 className="mb-1 font-sans text-base font-bold">{g.titulo}</h2>
        <ul>{ops.map((o) => {
          const on = f[g.clave] === o.slug, { [g.clave]: _, ...sin } = f;
          return <li key={o.slug}><Link scroll={false} href={liga(on ? sin : { ...f, [g.clave]: o.slug })} aria-current={on || undefined} className={`flex min-h-10 items-center justify-between gap-2 lg:min-h-8 ${on ? "font-bold text-magenta" : "hover:text-magenta"}`}><span>{on ? "✓ " : ""}{o.nombre}</span><span className="text-sm tabular-nums text-humo">{o.n}</span></Link></li>;
        })}</ul>
      </div>
    );
  });
  return (
    <div className="marco pt-8">
      <h1 className="text-4xl sm:text-5xl">{f.q ? `Resultados para “${f.q}”` : cat?.nombre ?? "Catálogo"}</h1>
      <p className="mt-2 text-lg text-humo">{cat && !f.q ? `${cat.texto} ` : ""}{lista.length} {lista.length === 1 ? "producto" : "productos"}.</p>
      <div className="mt-6 grid gap-8 lg:grid-cols-[14rem_1fr]">
        <aside>
          <details className="rounded-xl border border-linea px-4 lg:hidden"><summary className="py-3 font-semibold">Filtrar{activos ? ` (${activos})` : ""}</summary>{filtros}</details>
          <div className="sticky top-36 hidden max-h-[calc(100dvh-10rem)] overflow-y-auto lg:block">{filtros}</div>
        </aside>
        <div>
          {activos > 0 && (
            <div className="mb-5 flex flex-wrap gap-2">
              {Object.entries(f).map(([k, v]) => { const { [k as keyof Filtros]: _, ...sin } = f; const g = GRUPOS.find((x) => x.clave === k); const t = g ? nombreDe(g.opciones, v) : `“${v}”`; return <Link key={k} href={liga(sin)} className="ficha" aria-label={`Quitar filtro ${t}`}>{t} <span aria-hidden>×</span></Link>; })}
              {activos > 1 && <Link href="/catalogo" className="ficha border-transparent underline">Quitar todos</Link>}
            </div>
          )}
          {lista.length ? (
            <div className="grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-3 xl:grid-cols-4">{lista.map((p, i) => <Tarjeta key={p.id} p={p} prioridad={i < 4} />)}</div>
          ) : (
            <div className="rounded-2xl bg-vidrio p-8"><p className="text-lg font-semibold">No hay piezas con esa combinación.</p><p className="mt-2 text-humo">Quita un filtro o busca con otra palabra, por ejemplo “cilindro” o “pecera”.</p><Link href="/catalogo" className="boton mt-5">Ver todo el catálogo</Link></div>
          )}
        </div>
      </div>
    </div>
  );
}
