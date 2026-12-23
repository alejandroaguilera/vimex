export type VariantePrecio = {
  piezasCaja: number | null;
  precioCentavos: number | null;
  volCentavos: number | null;
  volDesdeCajas: number | null;
};

export const pesos = (centavos: number) =>
  new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN" }).format(centavos / 100);

/** Precio por pieza según las cajas totales de esa presentación. Null = se cotiza. */
export function precioPieza(v: VariantePrecio, cajas: number): number | null {
  if (v.precioCentavos == null) return null;
  if (v.volCentavos != null && v.volDesdeCajas != null && cajas >= v.volDesdeCajas) return v.volCentavos;
  return v.precioCentavos;
}

type Linea = { cajas: number; piezasCaja: number | null; precioCentavos: number | null };

export const importe = (l: Linea) =>
  l.precioCentavos == null || l.piezasCaja == null ? null : l.cajas * l.piezasCaja * l.precioCentavos;

/** completo = false cuando alguna línea todavía no tiene precio o piezas por caja. */
export function totales(lineas: Linea[]) {
  let subtotal = 0, cajas = 0, porCotizar = 0;
  for (const l of lineas) {
    cajas += l.cajas;
    const i = importe(l);
    if (i == null) porCotizar++;
    else subtotal += i;
  }
  return { subtotal, cajas, porCotizar, completo: lineas.length > 0 && porCotizar === 0 };
}

/** "1,234.50" -> 123450. Vacío -> null. Inválido -> undefined. */
export function aCentavos(texto: string): number | null | undefined {
  const t = texto.replace(/[$,\s]/g, "");
  if (!t) return null;
  if (!/^\d{1,7}(\.\d{1,2})?$/.test(t)) return undefined;
  return Math.round(Number(t) * 100);
}

/** Deja 10 dígitos de un teléfono mexicano, o null si no se puede. */
export function telefono10(texto: string): string | null {
  let d = texto.replace(/\D/g, "");
  if (d.length === 13 && d.startsWith("521")) d = d.slice(3);
  else if (d.length === 12 && d.startsWith("52")) d = d.slice(2);
  return d.length === 10 ? d : null;
}
