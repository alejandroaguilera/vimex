import Link from "next/link";
import { CarritoProvider } from "@/components/carrito";
import { Encabezado } from "@/components/encabezado";
import { leerAjustes, TELEFONOS, telBonito, urlWhats } from "@/lib/ajustes";
import { CATEGORIAS } from "@/lib/catalogo";

export default async function Tienda({ children }: { children: React.ReactNode }) {
  const a = await leerAjustes();
  return (
    <CarritoProvider>
      <Encabezado aviso={a.aviso} />
      <main id="contenido">{children}</main>
      <footer className="mt-20 bg-tinta text-white">
        <div className="marco grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-titulo text-xl font-extrabold">Vidriera Mexicana MG</p>
            <p className="mt-3 text-white/80">{a.direccion}</p>
            {a.horario && <p className="mt-2 text-white/80">{a.horario}</p>}
          </div>
          <div>
            <p className="font-semibold">Catálogo</p>
            <ul className="mt-2">{CATEGORIAS.map((c) => <li key={c.slug}><Link className="inline-block py-1.5 text-white/80 hover:text-white" href={`/catalogo?categoria=${c.slug}`}>{c.nombre}</Link></li>)}</ul>
          </div>
          <div>
            <p className="font-semibold">Ayuda</p>
            <ul className="mt-2">{[["/pedido-rapido", "Pedido rápido"], ["/envios", "Envíos y pagos"], ["/contacto", "Contacto"], ["/terminos", "Términos y condiciones"], ["/privacidad", "Aviso de privacidad"]].map(([h, t]) => <li key={h}><Link className="inline-block py-1.5 text-white/80 hover:text-white" href={h}>{t}</Link></li>)}</ul>
          </div>
          <div>
            <p className="font-semibold">Ventas</p>
            <ul className="mt-2">{TELEFONOS.map((t) => <li key={t.tel}><a className="inline-block py-1.5 text-white/80 hover:text-white" href={`tel:+52${t.tel}`}>{t.nombre}: {telBonito(t.tel)}</a></li>)}</ul>
            <a className="inline-block py-1.5 text-white/80 hover:text-white" href={`mailto:${a.correo}`}>{a.correo}</a>
          </div>
        </div>
        <p className="marco border-t border-white/15 py-5 text-sm text-white/70">© {new Date().getFullYear()} Vidriera Mexicana MG, S.A. de C.V.</p>
      </footer>
      <a href={urlWhats(a.whatsapp, "Hola, quiero información sobre sus productos de vidrio.")} target="_blank" rel="noopener" aria-label="Escribir por WhatsApp"
        className="fixed bottom-4 right-4 z-30 grid size-14 place-items-center rounded-full bg-[#0b7a43] text-white shadow-lg hover:bg-[#075e33]">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.200Zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.200-.3.200-.5.100a6.700 6.700 0 0 1-3.300-2.900c-.3-.4.300-.4.700-1.300.1-.2 0-.3 0-.5l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.300 3 3 0 0 0-.9 2.200c0 1.300.9 2.500 1.100 2.700.1.200 1.800 2.800 4.500 3.900 1.700.7 2.300.8 3.200.6.500-.1 1.500-.6 1.700-1.200.2-.6.2-1.100.2-1.200-.1-.1-.300-.2-.5-.300Z" /></svg>
      </a>
    </CarritoProvider>
  );
}
