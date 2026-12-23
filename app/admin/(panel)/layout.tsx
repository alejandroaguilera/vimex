import Link from "next/link";
import { salir } from "@/lib/admin";
import { exigirAdmin } from "@/lib/sesion";
export default async function Panel({ children }: { children: React.ReactNode }) {
  await exigirAdmin();
  return (
    <>
      <header className="bg-tinta text-white"><nav className="marco flex flex-wrap items-center gap-x-6 py-2 font-semibold">{[["/admin", "Pedidos"], ["/admin/productos", "Productos y precios"], ["/admin/ajustes", "Ajustes"], ["/", "Ver tienda"]].map(([h, t]) => <Link key={h} href={h} className="py-2 hover:underline">{t}</Link>)}<form action={salir} className="ml-auto"><button className="py-2 text-white/80 hover:underline">Salir</button></form></nav></header>
      <main className="marco py-8">{children}</main>
    </>
  );
}
