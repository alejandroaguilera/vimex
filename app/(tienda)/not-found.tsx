import Link from "next/link";
export default function NoEncontrado() {
  return <div className="marco py-24"><h1 className="text-4xl">No encontramos esta página</h1><p className="mt-3 text-lg text-humo">Puede que el producto ya no esté a la venta.</p><Link className="boton mt-6" href="/catalogo">Ver catálogo</Link></div>;
}
