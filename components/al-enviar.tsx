"use client";
import { useEffect } from "react";
import { useCarrito } from "./carrito";

/** Vacía el carrito una sola vez, al llegar del envío del pedido. */
export function AlEnviar() {
  const { vaciar, listo } = useCarrito();
  useEffect(() => { if (listo) { vaciar(); history.replaceState(null, "", location.pathname); } }, [listo, vaciar]);
  return null;
}
export function Copiar({ texto }: { texto: string }) {
  return <button type="button" className="ml-2 text-sm font-semibold text-magenta underline" onClick={(e) => { const b = e.currentTarget; navigator.clipboard.writeText(texto).then(() => { b.textContent = "Copiado"; }); }}>Copiar</button>;
}
