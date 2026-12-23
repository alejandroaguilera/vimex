"use client";
import { startTransition, useActionState } from "react";
import type { Aviso } from "@/lib/admin";

export function FormAdmin({ accion, children, boton = "Guardar cambios", fijo }: { accion: (a: Aviso, fd: FormData) => Promise<Aviso>; children: React.ReactNode; boton?: string; fijo?: boolean }) {
  const [r, enviar, va] = useActionState(accion, null);
  return (
    <form onSubmit={(e) => { e.preventDefault(); const fd = new FormData(e.currentTarget); startTransition(() => enviar(fd)); }}>
      {children}
      <div className={`flex flex-wrap items-center gap-4 py-4 ${fijo ? "sticky bottom-0 border-t border-linea bg-white" : ""}`}>
        <button className="boton" disabled={va}>{va ? "Guardando…" : boton}</button>
        <p role="status" className={r?.error ? "font-medium text-[#b3261e]" : "font-medium text-[#0b7a43]"}>{r?.error ?? r?.ok}</p>
      </div>
    </form>
  );
}
