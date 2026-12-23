export const CATEGORIAS = [
  { slug: "floreros", nombre: "Floreros", texto: "Mediano Jr., mediano, grande y XL, lisos o en color.", imagen: "/marca/rojo.webp" },
  { slug: "cilindros", nombre: "Cilindros", texto: "4, 5 y 6 pulgadas de diámetro, hasta 20 de alto.", imagen: "/catalogo/cilindros-5.webp" },
  { slug: "peceras", nombre: "Peceras", texto: "Ocho tamaños, lisas u ópticas.", imagen: "/marca/pecera-olan.webp" },
  { slug: "violeteros", nombre: "Violeteros", texto: "Para una flor o un ramillete.", imagen: "/catalogo/violetero-decorado.webp" },
  { slug: "copas", nombre: "Copas", texto: "Doce modelos para barra y mesa.", imagen: "/catalogo/copa-margarita.webp" },
  { slug: "capelos", nombre: "Capelos y terrarios", texto: "Domos, burbujas y bombillas.", imagen: "/catalogo/terrario-2.webp" },
  { slug: "artesanal", nombre: "Artesanal", texto: "Canastas, conchas, cisnes y ángeles.", imagen: "/catalogo/cisne.webp" },
] as const;

export const USOS = [
  { slug: "florerias", nombre: "Florerías" },
  { slug: "centros-de-mesa", nombre: "Centros de mesa" },
  { slug: "eventos", nombre: "Eventos y bodas" },
  { slug: "velas", nombre: "Velas" },
  { slug: "terrarios", nombre: "Terrarios" },
  { slug: "recuerdos", nombre: "Recuerdos" },
  { slug: "bares-y-restaurantes", nombre: "Bares y restaurantes" },
  { slug: "hogar", nombre: "Hogar" },
] as const;

export const ACABADOS = [
  { slug: "liso", nombre: "Transparente" },
  { slug: "decorado", nombre: "De color" },
  { slug: "optico", nombre: "Óptico" },
  { slug: "artesanal", nombre: "Artesanal" },
] as const;

export const ALTURAS = [
  { slug: "15", nombre: "Hasta 15 cm", min: 0, max: 15.4 },
  { slug: "25", nombre: "16 a 25 cm", min: 15.41, max: 25.4 },
  { slug: "40", nombre: "26 a 40 cm", min: 25.41, max: 40.7 },
  { slug: "mas", nombre: "Más de 40 cm", min: 40.71, max: 999 },
] as const;

export const COLOR_HEX: Record<string, string> = {
  Azul: "#1450c8", Rojo: "#cf1722", "Ámbar": "#eaa70c", Naranja: "#f0641e",
  Tornasol: "linear-gradient(135deg,#cfe3e6,#f1d9c2 45%,#d9c8ea)",
};

export const ESTADOS_MX = ["Aguascalientes", "Baja California", "Baja California Sur", "Campeche", "Chiapas", "Chihuahua", "Ciudad de México", "Coahuila", "Colima", "Durango", "Estado de México", "Guanajuato", "Guerrero", "Hidalgo", "Jalisco", "Michoacán", "Morelos", "Nayarit", "Nuevo León", "Oaxaca", "Puebla", "Querétaro", "Quintana Roo", "San Luis Potosí", "Sinaloa", "Sonora", "Tabasco", "Tamaulipas", "Tlaxcala", "Veracruz", "Yucatán", "Zacatecas"];

export const nombreDe = (lista: readonly { slug: string; nombre: string }[], slug: string) =>
  lista.find((x) => x.slug === slug)?.nombre ?? slug;

export const normaliza = (t: string) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

const n1 = (n: number) => n.toLocaleString("es-MX", { maximumFractionDigits: 1 });
export function medidas(v: { diametroCm: number | null; alturaCm: number | null }) {
  if (v.diametroCm && v.alturaCm) return `${n1(v.diametroCm)} × ${n1(v.alturaCm)} cm`;
  if (v.diametroCm) return `${n1(v.diametroCm)} cm de diámetro`;
  return null;
}
