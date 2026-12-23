import Link from "next/link";
import { FormAdmin } from "@/components/form-admin";
import { nombreCompleto } from "@/components/tarjeta";
import { crearProducto, guardarPrecios } from "@/lib/admin";
import { CATEGORIAS } from "@/lib/catalogo";
import { db } from "@/lib/db";
import { exigirAdmin } from "@/lib/sesion";

const cent = (c: number | null) => (c == null ? "" : (c / 100).toFixed(2));
export default async function Productos({ searchParams }: { searchParams: Promise<{ categoria?: string }> }) {
  await exigirAdmin();
  const { categoria = "floreros" } = await searchParams;
  const [ps, sin] = await Promise.all([db.producto.findMany({ where: { categoria }, include: { variantes: { orderBy: { orden: "asc" } } }, orderBy: { orden: "asc" } }), db.variante.count({ where: { precioCentavos: null } })]);
  return (
    <>
      <h1 className="text-3xl">Productos y precios</h1>
      <p className="mt-2 max-w-2xl text-humo">Precio por pieza con IVA. Si lo dejas vacío, la tienda dice “Precio con tu cotización”. {sin} presentaciones siguen sin precio.</p>
      <div className="mt-4 flex flex-wrap gap-2">{CATEGORIAS.map((c) => <Link key={c.slug} className={`ficha ${c.slug === categoria ? "ficha-activa" : ""}`} href={`/admin/productos?categoria=${c.slug}`}>{c.nombre}</Link>)}</div>
      <FormAdmin key={categoria} accion={guardarPrecios} fijo boton="Guardar precios">
        <div className="mt-6 overflow-x-auto"><table className="w-full min-w-3xl text-left"><thead className="border-b-2 border-tinta text-sm"><tr>{["Pieza", "Piezas por caja", "Precio", "Precio volumen", "Desde cajas", "Disponible"].map((h) => <th key={h} className="py-2 pr-3">{h}</th>)}</tr></thead><tbody className="divide-y divide-linea">{ps.flatMap((p) => p.variantes.map((v) => (
          <tr key={v.id}><td className="py-2 pr-3"><input type="hidden" name="id" value={v.id} /><Link className="font-semibold underline-offset-4 hover:underline" href={`/admin/productos/${p.id}`}>{nombreCompleto(p)}{v.nombre !== "Única" && `, ${v.nombre}`}</Link>{!p.activo && <span className="ml-2 rounded bg-ambar px-1.5 text-sm">Oculto</span>}</td>
            {([["pzs", v.piezasCaja ?? ""], ["precio", cent(v.precioCentavos)], ["vol", cent(v.volCentavos)], ["desde", v.volDesdeCajas ?? ""]] as const).map(([k, x]) => <td key={k} className="w-28 pr-3"><input aria-label={`${k} ${v.clave}`} name={`${k}_${v.id}`} defaultValue={x} inputMode="decimal" className="campo-chico" /></td>)}
            <td className="w-20"><input type="checkbox" aria-label={`Disponible ${v.clave}`} name={`disp_${v.id}`} defaultChecked={v.disponible} className="size-5 accent-magenta" /></td></tr>)))}</tbody></table></div>
      </FormAdmin>
      <section className="mt-10 max-w-md border-t border-linea pt-6"><h2 className="mb-4 text-2xl">Agregar producto</h2><FormAdmin accion={crearProducto} boton="Crear producto"><label className="etiqueta" htmlFor="nombre">Nombre</label><input id="nombre" name="nombre" className="campo" /><label className="etiqueta mt-4" htmlFor="categoria">Categoría</label><select id="categoria" name="categoria" defaultValue={categoria} className="campo">{CATEGORIAS.map((c) => <option key={c.slug} value={c.slug}>{c.nombre}</option>)}</select></FormAdmin></section>
    </>
  );
}
