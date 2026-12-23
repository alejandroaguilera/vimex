import { FormAdmin } from "@/components/form-admin";
import { entrar } from "@/lib/admin";
export default function Entrar() {
  return <main className="mx-auto max-w-sm px-4 py-24"><h1 className="mb-6 text-3xl">Panel de Vidriera Mexicana</h1><FormAdmin accion={entrar} boton="Entrar"><label className="etiqueta" htmlFor="clave">Contraseña</label><input id="clave" name="clave" type="password" autoComplete="current-password" required className="campo" /></FormAdmin></main>;
}
