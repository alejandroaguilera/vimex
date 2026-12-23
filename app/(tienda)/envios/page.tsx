import type { Metadata } from "next";
import Link from "next/link";
import { leerAjustes, urlWhats } from "@/lib/ajustes";

export const metadata: Metadata = { title: "Envíos, pagos y piezas rotas", alternates: { canonical: "/envios" } };
export default async function Envios() {
  const a = await leerAjustes();
  return (
    <div className="marco prosa pt-10">
      <h1 className="text-4xl sm:text-5xl">Envíos y pagos</h1>
      <h2>Cómo se envía</h2><p>{a.envios}</p>
      <h2>Si algo llega roto</h2><p>{a.roturas}</p>
      <h2>Cómo se paga</h2><p>Primero recibes tu total, con precio y flete. La página de tu pedido muestra las formas de pago disponibles{a.clabe ? ", incluida la transferencia SPEI" : ""}. No pedimos datos de tarjeta en este sitio.</p>
      <h2>Cuánto trae cada caja</h2><p>La venta es por caja. Cada producto indica cuántas piezas trae; en las medidas donde aún no aparece, te lo confirmamos al cotizar.</p>
      <h2>Factura</h2><p>Marca “Necesito factura” al enviar tu pedido y te pediremos tus datos fiscales.</p>
      <div className="mt-8 flex flex-wrap gap-3"><Link className="boton" href="/catalogo">Ver catálogo</Link><a className="boton-whats" href={urlWhats(a.whatsapp, "Hola, tengo una duda sobre envíos: ")} target="_blank" rel="noopener">Preguntar por WhatsApp</a></div>
    </div>
  );
}
