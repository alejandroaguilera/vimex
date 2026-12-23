import type { Metadata } from "next";
import { leerAjustes } from "@/lib/ajustes";

export const metadata: Metadata = { title: "Términos y condiciones" };
export default async function Terminos() {
  const a = await leerAjustes();
  return (
    <div className="marco prosa pt-10">
      <h1 className="text-4xl sm:text-5xl">Términos y condiciones</h1>
      <h2>Quién vende</h2><p>Vidriera Mexicana MG, S.A. de C.V., {a.direccion}. Correo: {a.correo}.</p>
      <h2>Pedidos y cotización</h2><p>Enviar un pedido es una solicitud de cotización y no te obliga a comprar. La venta se cierra cuando te confirmamos el total y realizas el pago.</p>
      <h2>Precios</h2><p>Los precios se muestran en pesos mexicanos, por pieza y con IVA incluido. El flete se cotiza por separado y forma parte del total que ves antes de pagar.</p>
      <h2>Producto</h2><p>Las fotos son de referencia. Puede haber ligeras diferencias de medida, tono y acabado entre piezas.</p>
      <h2>Entrega</h2><p>{a.envios}</p>
      <h2>Piezas rotas</h2><p>{a.roturas}</p>
      <h2>Aclaraciones</h2><p>Escríbenos a {a.correo} con tu número de pedido. Conservas en todo momento los derechos que te da la Ley Federal de Protección al Consumidor y puedes acudir a la Profeco.</p>
    </div>
  );
}
