import type { Metadata } from "next";
import { leerAjustes } from "@/lib/ajustes";

export const metadata: Metadata = { title: "Aviso de privacidad" };
export default async function Privacidad() {
  const a = await leerAjustes();
  return (
    <div className="marco prosa pt-10">
      <h1 className="text-4xl sm:text-5xl">Aviso de privacidad</h1>
      <h2>Quién es responsable</h2><p>Vidriera Mexicana MG, S.A. de C.V., con domicilio en {a.direccion}, es responsable del uso y protección de tus datos personales.</p>
      <h2>Qué datos pedimos</h2><p>Nombre, teléfono y, si los proporcionas, correo, nombre de tu negocio, domicilio de entrega y RFC. No pedimos datos sensibles ni datos de tarjeta en este sitio.</p>
      <h2>Para qué los usamos</h2><ul><li>Cotizar, cobrar, preparar y entregar tu pedido.</li><li>Comunicarnos contigo sobre ese pedido y atender aclaraciones.</li><li>Emitir tu factura cuando la solicites.</li></ul><p>No usamos tus datos para publicidad.</p>
      <h2>Con quién los compartimos</h2><p>Con la paquetería o transporte que entrega tu pedido y con las autoridades cuando la ley lo exige.</p>
      <h2>Tus derechos</h2><p>Puedes pedir acceso, rectificación, cancelación u oposición al uso de tus datos, o revocar tu consentimiento, escribiendo a {a.correo}. Incluye tu nombre, un medio para responderte y qué datos quieres revisar.</p>
      <h2>Almacenamiento en tu navegador</h2><p>Guardamos en tu dispositivo las piezas que agregas a tu pedido para que no se pierdan. No usamos cookies de publicidad ni de rastreo.</p>
      <h2>Cambios</h2><p>Cualquier cambio a este aviso se publicará en esta página.</p>
    </div>
  );
}
