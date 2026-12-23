import type { Metadata } from "next";
import { FormularioPedido } from "@/components/formulario-pedido";

export const metadata: Metadata = { title: "Tu pedido", robots: { index: false } };
export default function Carrito() {
  return <div className="marco pt-8"><h1 className="text-4xl sm:text-5xl">Tu pedido</h1><FormularioPedido /></div>;
}
