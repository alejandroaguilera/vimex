import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FormAdmin } from "@/components/form-admin";
import { nombreCompleto } from "@/components/tarjeta";
import { guardarProducto } from "@/lib/admin";
import { ACABADOS, CATEGORIAS, USOS } from "@/lib/catalogo";
import { db } from "@/lib/db";
import { exigirAdmin } from "@/lib/sesion";

export default async function Editar({ params }: { params: Promise<{ id: string }> }) {
  await exigirAdmin();
  const p = await db.producto.findUnique({ where: { id: (await params).id }, include: { variantes: { orderBy: { orden: "asc" } } } });
  if (!p) notFound();
  return (
    <>
      <Link className="enlace" href={`/admin/productos?categoria=${p.categoria}`}>Volver a productos</Link>
      <h1 className="mt-3 text-3xl">{nombreCompleto(p)}</h1>
      {p.activo && <Link className="enlace" href={`/producto/${p.slug}`} target="_blank">Ver en la tienda</Link>}
      <FormAdmin key={p.actualizado.toISOString()} accion={guardarProducto.bind(null, p.id)}>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div><label className="etiqueta" htmlFor="nombre">Nombre</label><input id="nombre" name="nombre" defaultValue={p.nombre} className="campo" /></div>
          <div><label className="etiqueta" htmlFor="tamano">Tamaño (Mediano, Grande…)</label><input id="tamano" name="tamano" defaultValue={p.tamano ?? ""} className="campo" /></div>
          <div><label className="etiqueta" htmlFor="categoria">Categoría</label><select id="categoria" name="categoria" defaultValue={p.categoria} className="campo">{CATEGORIAS.map((c) => <option key={c.slug} value={c.slug}>{c.nombre}</option>)}</select></div>
          <div><label className="etiqueta" htmlFor="acabado">Acabado</label><select id="acabado" name="acabado" defaultValue={p.acabado} className="campo">{ACABADOS.map((c) => <option key={c.slug} value={c.slug}>{c.nombre}</option>)}</select></div>
          <div className="md:col-span-2"><label className="etiqueta" htmlFor="descripcion">Descripción</label><textarea id="descripcion" name="descripcion" rows={2} defaultValue={p.descripcion} className="campo" /></div>
          <div className="md:col-span-2"><label className="etiqueta" htmlFor="colores">Colores, separados por coma</label><input id="colores" name="colores" defaultValue={p.colores.join(", ")} className="campo" /></div>
        </div>
        <fieldset className="mt-5"><legend className="etiqueta">Usos</legend><div className="flex flex-wrap gap-x-5">{USOS.map((u) => <label key={u.slug} className="flex min-h-10 items-center gap-2"><input type="checkbox" name={`uso_${u.slug}`} defaultChecked={p.usos.includes(u.slug)} className="size-5 accent-magenta" />{u.nombre}</label>)}</div></fieldset>
        <h2 className="mt-6 text-xl">Medidas</h2>
        <ul className="mt-2 max-w-2xl space-y-2">{p.variantes.map((v) => <li key={v.id} className="grid grid-cols-[1fr_7rem_7rem] gap-2">{([["vn", "Nombre", v.nombre], ["vd", "Diámetro cm", v.diametroCm ?? ""], ["va", "Altura cm", v.alturaCm ?? ""]] as const).map(([k, e, x]) => <label key={k} className="text-sm">{e}<input name={`${k}_${v.id}`} defaultValue={x} className="campo-chico" /></label>)}</li>)}</ul>
        <label className="mt-3 block max-w-xs text-sm">Agregar otra medida o versión<input name="nueva" className="campo-chico" placeholder='Ej. 6" × 8"' /></label>
        <h2 className="mt-6 text-xl">Fotos</h2>
        <div className="mt-2 flex flex-wrap gap-4">{p.imagenes.map((i) => <label key={i} className="text-sm"><Image src={i} alt="" width={110} height={132} className="rounded-lg bg-vidrio" /><span className="mt-1 flex items-center gap-1.5"><input type="checkbox" name={`quitar_${i}`} />Quitar</span></label>)}</div>
        <label className="etiqueta mt-4">Subir foto (queda como principal)<input type="file" name="foto" accept="image/jpeg,image/png,image/webp" className="mt-1 block font-normal" /></label>
        <div className="mt-5 flex gap-6"><label className="flex items-center gap-2 font-semibold"><input type="checkbox" name="activo" defaultChecked={p.activo} className="size-5 accent-magenta" />Visible en la tienda</label><label className="flex items-center gap-2 font-semibold"><input type="checkbox" name="destacado" defaultChecked={p.destacado} className="size-5 accent-magenta" />En la portada</label></div>
      </FormAdmin>
    </>
  );
}
