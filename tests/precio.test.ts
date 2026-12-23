import test from "node:test";
import assert from "node:assert/strict";
import { aCentavos, importe, precioPieza, telefono10, totales } from "../lib/precio.ts";

const v = { piezasCaja: 12, precioCentavos: 5000, volCentavos: 4500, volDesdeCajas: 5 };

test("el precio de volumen entra justo en el mínimo de cajas", () => {
  assert.equal(precioPieza(v, 4), 5000);
  assert.equal(precioPieza(v, 5), 4500);
});
test("sin precio base se cotiza aunque haya precio de volumen", () => {
  assert.equal(precioPieza({ ...v, precioCentavos: null }, 10), null);
});
test("volumen incompleto se ignora", () => {
  assert.equal(precioPieza({ ...v, volDesdeCajas: null }, 99), 5000);
});
test("importe por caja y totales con líneas por cotizar", () => {
  const a = { cajas: 2, piezasCaja: 12, precioCentavos: 5000 };
  const b = { cajas: 1, piezasCaja: null, precioCentavos: 5000 };
  assert.equal(importe(a), 120000);
  assert.equal(importe(b), null);
  assert.deepEqual(totales([a, b]), { subtotal: 120000, cajas: 3, porCotizar: 1, completo: false });
  assert.equal(totales([a]).completo, true);
  assert.equal(totales([]).completo, false);
});
test("captura de precios", () => {
  assert.equal(aCentavos("$1,234.50"), 123450);
  assert.equal(aCentavos("19.99"), 1999);
  assert.equal(aCentavos(" "), null);
  assert.equal(aCentavos("12.345"), undefined);
  assert.equal(aCentavos("-5"), undefined);
});
test("teléfonos mexicanos", () => {
  assert.equal(telefono10("81 4005 0501"), "8140050501");
  assert.equal(telefono10("+52 1 81 4005 0501"), "8140050501");
  assert.equal(telefono10("+52 81 4005 0501"), "8140050501");
  assert.equal(telefono10("4005 0501"), null);
});
