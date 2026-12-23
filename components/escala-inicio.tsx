"use client";
import Link from "next/link";
import { useState } from "react";
import { Escala } from "./escala";

export function EscalaInicio({ slug, variantes }: { slug: string; variantes: { id: string; nombre: string; diametroCm: number | null; alturaCm: number | null }[] }) {
  const [id, setId] = useState(variantes[Math.min(4, variantes.length - 1)].id);
  const v = variantes.find((x) => x.id === id)!;
  return (
    <section className="marco pt-20">
      <div className="grid items-center gap-8 rounded-3xl border border-linea p-5 sm:p-10 lg:grid-cols-[1fr_1.7fr]">
        <div>
          <h2 className="text-3xl sm:text-4xl">Compara las medidas antes de pedir</h2>
          <p className="mt-4 text-lg text-humo">Los cilindros de 5 pulgadas, dibujados a escala entre sí. Toca uno para ver sus centímetros.</p>
          <p className="mt-5 font-titulo text-2xl font-extrabold" aria-live="polite">{v.nombre} <span className="text-base font-medium text-humo">diámetro × altura</span></p>
          <Link href={`/producto/${slug}`} className="boton mt-5">Ver cilindros de 5&quot;</Link>
        </div>
        <Escala forma="cilindro" piezas={variantes} elegida={id} onElegir={setId} />
      </div>
    </section>
  );
}
