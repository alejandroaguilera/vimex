import { FormAdmin } from "@/components/form-admin";
import { guardarAjustes } from "@/lib/admin";
import { AJUSTES, leerAjustes, type ClaveAjuste } from "@/lib/ajustes";
import { exigirAdmin } from "@/lib/sesion";
export default async function Ajustes() {
  await exigirAdmin();
  const a = await leerAjustes();
  return <><h1 className="text-3xl">Ajustes</h1><div className="mt-6 max-w-2xl"><FormAdmin accion={guardarAjustes}><div className="space-y-4">{(Object.keys(AJUSTES) as ClaveAjuste[]).map((k) => <div key={k}><label className="etiqueta" htmlFor={k}>{AJUSTES[k].etiqueta}</label>{["envios", "roturas"].includes(k) ? <textarea id={k} name={k} rows={4} defaultValue={a[k]} className="campo" /> : <input id={k} name={k} defaultValue={a[k]} className="campo" />}</div>)}</div></FormAdmin></div></>;
}
