// Catálogo Vimex 2026, transcrito del PDF. Medidas en cm; piezasCaja null = el PDF no lo dice.
const pulg = (n) => Math.round(n * 2.54 * 10) / 10;
const una = (clave, diametroCm, alturaCm, piezasCaja, extra = {}) => [{ clave, nombre: "Única", diametroCm, alturaCm, piezasCaja, ...extra }];
const cil = (d, alturas) => alturas.map((h) => ({ clave: `CIL-${d}X${h}`, nombre: `${d}" × ${h}"`, diametroCm: pulg(d), alturaCm: pulg(h), piezasCaja: null }));
const tallas = (pref, lista) => lista.map(([n, pzs]) => ({ clave: `${pref}-${n.toUpperCase().slice(0, 3)}`, nombre: n, diametroCm: null, alturaCm: null, piezasCaja: pzs }));
const CMG = [["Chica", 24], ["Mediana", 12], ["Grande", 12]];

export const catalogo = [
  // Violeteros
  { slug: "violetero-espiral", nombre: "Violetero Espiral", categoria: "violeteros", acabado: "liso", imagenes: ["violetero-espiral"], usos: ["florerias", "centros-de-mesa"], descripcion: "Silueta de burbujas apiladas para una sola flor o un ramillete pequeño.", variantes: una("VIO-ESPIRAL", 8.5, 21, 24) },
  { slug: "violetero-aleman", nombre: "Violetero Alemán", categoria: "violeteros", acabado: "liso", imagenes: ["violetero-aleman"], usos: ["florerias", "centros-de-mesa"], descripcion: "Forma clásica de hombro ancho y base recogida, en vidrio transparente.", variantes: una("VIO-ALEMAN", 7.4, 22, 24) },
  { slug: "violetero-espiga", nombre: "Violetero Espiga", categoria: "violeteros", acabado: "liso", destacado: true, imagenes: ["violetero-espiga"], usos: ["florerias", "centros-de-mesa", "recuerdos"], descripcion: "Delgado y alto, para rosa individual o tallo largo.", variantes: una("VIO-ESPIGA", 5.4, 25, 30) },
  { slug: "violetero-hongo-chico", nombre: "Violetero Hongo Chico", categoria: "violeteros", acabado: "liso", imagenes: ["violetero-hongo"], usos: ["florerias", "centros-de-mesa"], descripcion: "Boca abierta en forma de plato y cuerpo cónico que sostiene el tallo derecho.", variantes: una("VIO-HONGO-CH", 7.5, 22, 24) },
  { slug: "violetero-decorado", nombre: "Violetero Decorado", categoria: "violeteros", acabado: "decorado", destacado: true, imagenes: ["violetero-decorado"], colores: ["Azul", "Rojo", "Ámbar"], usos: ["florerias", "centros-de-mesa", "recuerdos"], descripcion: "El violetero alto con color aplicado, parejo o degradado hacia la boca.", variantes: una("VIO-DEC", 5.4, 25, 24) },
  { slug: "violetero-aleman-decorado", nombre: "Violetero Alemán Decorado", categoria: "violeteros", acabado: "decorado", imagenes: ["violetero-aleman-decorado"], colores: ["Azul"], usos: ["florerias", "centros-de-mesa"], descripcion: "La forma alemana en color intenso.", variantes: una("VIO-ALEMAN-DEC", 9, 18, 24) },

  // Floreros Mediano Jr.
  { slug: "florero-africano-mediano-jr", nombre: "Florero Africano", tamano: "Mediano Jr.", categoria: "floreros", acabado: "liso", imagenes: ["africano"], usos: ["florerias", "centros-de-mesa"], descripcion: "Cuello alto con anillos y borde ondulado.", variantes: una("FLO-AFR-JR", 9, 18, 24) },
  { slug: "florero-alcatraz-mediano-jr", nombre: "Florero Alcatraz", tamano: "Mediano Jr.", categoria: "floreros", acabado: "liso", destacado: true, imagenes: ["alcatraz"], usos: ["florerias", "centros-de-mesa"], descripcion: "Cuerpo redondo y boca con olán, para bouquets compactos.", variantes: una("FLO-ALC-JR", 11, 16, 24) },
  { slug: "florero-belgica-mediano-jr", nombre: "Florero Bélgica", tamano: "Mediano Jr.", categoria: "floreros", acabado: "liso", imagenes: ["belgica"], usos: ["florerias", "centros-de-mesa"], descripcion: "Jarrón de hombro ancho con anillos en la base.", variantes: una("FLO-BEL-JR", 7, 18, 24) },
  { slug: "florero-bombay-mediano-jr", nombre: "Florero Bombay", tamano: "Mediano Jr.", categoria: "floreros", acabado: "liso", imagenes: ["bombay"], usos: ["florerias", "centros-de-mesa"], descripcion: "Base esférica y cuello largo que abre el arreglo.", variantes: una("FLO-BOM-JR", 10, 23, 24) },
  { slug: "florero-d1-mediano-jr", nombre: "Florero D-1", tamano: "Mediano Jr.", categoria: "floreros", acabado: "liso", imagenes: ["d1"], usos: ["florerias", "centros-de-mesa"], descripcion: "Recto y acinturado, con borde de olán pequeño.", variantes: una("FLO-D1-JR", 9, 21, 24) },
  { slug: "florero-alcatraz-mediano-jr-decorado", nombre: "Florero Alcatraz Decorado", tamano: "Mediano Jr.", categoria: "floreros", acabado: "decorado", destacado: true, imagenes: ["alcatraz-decorado"], colores: ["Naranja", "Ámbar", "Rojo", "Azul"], usos: ["florerias", "centros-de-mesa"], descripcion: "El Alcatraz en color. Elige la boca con olán o sin olán.", variantes: [
    { clave: "FLO-ALC-JR-DEC-O", nombre: "Con olán", diametroCm: 11, alturaCm: 16, piezasCaja: 24 },
    { clave: "FLO-ALC-JR-DEC-S", nombre: "Sin olán", diametroCm: 11, alturaCm: 16, piezasCaja: 24 } ] },
  { slug: "florero-d1-mediano-jr-decorado", nombre: "Florero D-1 Decorado", tamano: "Mediano Jr.", categoria: "floreros", acabado: "decorado", imagenes: ["d1-decorado"], colores: ["Ámbar"], usos: ["florerias", "centros-de-mesa"], descripcion: "El D-1 en color, disponible en varios tonos.", variantes: una("FLO-D1-JR-DEC", 9, 21, 24) },

  // Floreros Medianos
  { slug: "florero-pata-de-elefante-mediano", nombre: "Florero Pata de Elefante", tamano: "Mediano", categoria: "floreros", acabado: "liso", destacado: true, imagenes: ["pata-elefante", "pata-elefante-olan"], usos: ["florerias", "centros-de-mesa"], descripcion: "Acinturado y estable, abre el ramo sin que se caiga. Con boca lisa o con olán.", variantes: [
    { clave: "FLO-PATA-MED", nombre: "Boca lisa", diametroCm: 11.5, alturaCm: 22, piezasCaja: 12, imagen: "pata-elefante" },
    { clave: "FLO-PATA-MED-O", nombre: "Con olán", diametroCm: 11.5, alturaCm: 22, piezasCaja: 12, imagen: "pata-elefante-olan" } ] },
  { slug: "florero-cristina-mediano", nombre: "Florero Cristina", tamano: "Mediano", categoria: "floreros", acabado: "liso", imagenes: ["cristina", "cristina-olan"], usos: ["florerias", "centros-de-mesa"], descripcion: "Tibor ancho de boca abierta, para arreglos con volumen.", variantes: [
    { clave: "FLO-CRI-MED", nombre: "Liso", diametroCm: 16.5, alturaCm: 20.3, piezasCaja: 12, imagen: "cristina" },
    { clave: "FLO-CRI-MED-O", nombre: "Con olán", diametroCm: 16.5, alturaCm: 20.3, piezasCaja: 12, imagen: "cristina-olan" } ] },
  { slug: "florero-aladino-mediano", nombre: "Florero Aladino", tamano: "Mediano", categoria: "floreros", acabado: "liso", imagenes: ["aladino"], usos: ["florerias", "centros-de-mesa"], descripcion: "Gota de cuello largo para pocos tallos.", variantes: una("FLO-ALA-MED", 7, 22, 24) },
  { slug: "florero-pata-de-elefante-mediano-decorado", nombre: "Florero Pata de Elefante Decorado", tamano: "Mediano", categoria: "floreros", acabado: "decorado", imagenes: ["pata-elefante-decorada"], colores: ["Rojo", "Ámbar"], usos: ["florerias", "centros-de-mesa"], descripcion: "La pata de elefante en varios colores.", variantes: una("FLO-PATA-MED-DEC", 11.3, 22, 12) },
  { slug: "florero-greta-decorado", nombre: "Florero Greta Decorado", tamano: "Mediano", categoria: "floreros", acabado: "decorado", destacado: true, imagenes: ["greta"], colores: ["Tornasol"], usos: ["florerias", "centros-de-mesa"], descripcion: "Gajos marcados y boca ondulada, con acabado tornasol. Disponible en varios colores.", variantes: una("FLO-GRE-MED-DEC", 11.3, 22, 12) },

  // Floreros Grandes
  { slug: "florero-pata-de-elefante-grande", nombre: "Florero Pata de Elefante", tamano: "Grande", categoria: "floreros", acabado: "liso", imagenes: ["pata-elefante-grande"], usos: ["florerias", "eventos"], descripcion: "La pata de elefante para ramos de tallo largo.", variantes: una("FLO-PATA-GDE", null, null, 12) },
  { slug: "florero-pata-de-elefante-grande-rayado", nombre: "Florero Pata de Elefante Rayado", tamano: "Grande", categoria: "floreros", acabado: "optico", imagenes: ["pata-elefante-rayado", "pata-elefante-rayado-2"], usos: ["florerias", "eventos"], descripcion: "Rayado en espiral que mueve la luz y disimula los tallos.", variantes: una("FLO-PATA-GDE-RAY", null, null, 12) },
  { slug: "florero-hongo-grande", nombre: "Florero Hongo", tamano: "Grande", categoria: "floreros", acabado: "liso", imagenes: ["hongo-grande"], usos: ["florerias", "centros-de-mesa"], descripcion: "Base cónica y plato superior para arreglos bajos y abiertos.", variantes: una("FLO-HONGO-GDE", null, null, 6) },
  { slug: "florero-bambino-grande", nombre: "Florero Bambino", tamano: "Grande", categoria: "floreros", acabado: "liso", imagenes: ["bambino"], usos: ["florerias", "eventos"], descripcion: "Cintura doble y cuerpo bulboso, con presencia propia.", variantes: una("FLO-BAM-GDE", null, null, 6) },
  { slug: "florero-paris-grande", nombre: "Florero París", tamano: "Grande", categoria: "floreros", acabado: "liso", imagenes: ["paris"], usos: ["florerias", "eventos"], descripcion: "Jarrón alto de hombro redondo y boca con olán.", variantes: una("FLO-PAR-GDE", null, null, 12) },
  { slug: "florero-greco-grande", nombre: "Florero Greco", tamano: "Grande", categoria: "floreros", acabado: "liso", imagenes: ["greco"], usos: ["florerias", "eventos"], descripcion: "Cono sobre pie, para arreglos verticales.", variantes: una("FLO-GRC-GDE", null, null, 12) },
  { slug: "florero-lucia-grande", nombre: "Florero Lucía", tamano: "Grande", categoria: "floreros", acabado: "liso", imagenes: ["lucia"], usos: ["florerias", "eventos"], descripcion: "Jarrón esbelto de cuello corto y boca abierta.", variantes: una("FLO-LUC-GDE", null, null, 12) },
  { slug: "florero-paris-grande-decorado", nombre: "Florero París Decorado", tamano: "Grande", categoria: "floreros", acabado: "decorado", destacado: true, imagenes: ["paris-decorado"], colores: ["Rojo"], usos: ["florerias", "eventos"], descripcion: "El París en color pleno, con olán.", variantes: una("FLO-PAR-GDE-DEC", null, null, 12) },
  { slug: "florero-pata-de-elefante-grande-decorado", nombre: "Florero Pata de Elefante Decorado", tamano: "Grande", categoria: "floreros", acabado: "decorado", imagenes: ["d1-decorado"], colores: ["Ámbar"], usos: ["florerias", "eventos"], descripcion: "La pata de elefante grande en color.", variantes: una("FLO-PATA-GDE-DEC", null, null, 12) },
  { slug: "florero-106-tibor-decorado", nombre: "Florero 106 Tibor Decorado", tamano: "Grande", categoria: "floreros", acabado: "decorado", imagenes: ["tibor"], colores: ["Rojo"], usos: ["florerias", "eventos"], descripcion: "Tibor ancho de color profundo y boca ondulada.", variantes: una("FLO-106-GDE-DEC", null, null, 6) },

  // Floreros XL
  { slug: "florero-greco-xl-optico", nombre: "Florero Greco Óptico", tamano: "XL", categoria: "floreros", acabado: "optico", imagenes: ["greco-optico"], usos: ["eventos", "florerias"], descripcion: "El Greco más grande, con textura óptica en espiral.", variantes: una("FLO-GRC-XL-OPT", null, null, 6) },
  { slug: "florero-greco-xl", nombre: "Florero Greco", tamano: "XL", categoria: "floreros", acabado: "liso", imagenes: ["greco-xl"], usos: ["eventos", "florerias"], descripcion: "Cono sobre pie en formato XL para montajes de evento.", variantes: una("FLO-GRC-XL", null, null, 6) },
  { slug: "florero-bombay-xl", nombre: "Florero Bombay", tamano: "XL", categoria: "floreros", acabado: "liso", imagenes: ["bombay-xl"], usos: ["eventos", "florerias"], descripcion: "Base esférica amplia y cuello corto, en formato XL.", variantes: una("FLO-BOM-XL", null, null, 6) },

  // Cilindros
  { slug: "cilindro-4-pulgadas", nombre: 'Cilindro de 4"', categoria: "cilindros", acabado: "liso", forma: "cilindro", destacado: true, imagenes: ["cilindros-4"], usos: ["eventos", "centros-de-mesa", "velas", "florerias"], descripcion: "Cilindro recto de 4 pulgadas de diámetro en ocho alturas, para escalonar centros de mesa.", variantes: cil(4, [4, 6, 8, 10, 12, 14, 16, 20]) },
  { slug: "cilindro-5-pulgadas", nombre: 'Cilindro de 5"', categoria: "cilindros", acabado: "liso", forma: "cilindro", destacado: true, imagenes: ["cilindros-5"], usos: ["eventos", "centros-de-mesa", "velas", "florerias"], descripcion: "Cilindro recto de 5 pulgadas de diámetro en nueve alturas, para velas flotantes, flor sumergida o ramo.", variantes: cil(5, [4, 5, 6, 8, 10, 12, 14, 16, 20]) },
  { slug: "cilindro-6-pulgadas", nombre: 'Cilindro de 6"', categoria: "cilindros", acabado: "liso", forma: "cilindro", imagenes: ["cilindros-6"], usos: ["eventos", "centros-de-mesa", "velas", "florerias"], descripcion: "El diámetro más amplio, para arreglos grandes y velas gruesas.", variantes: cil(6, [5, 6, 14, 16, 20]) },
  { slug: "cilindro-optico-5-pulgadas", nombre: 'Cilindro Óptico de 5"', categoria: "cilindros", acabado: "optico", forma: "cilindro", imagenes: ["cil-optico-10", "cil-optico-8"], usos: ["centros-de-mesa", "velas", "eventos"], descripcion: "Textura óptica en espiral que multiplica la luz de la vela.", variantes: [8, 10].map((h) => ({ clave: `CIL-OPT-5X${h}`, nombre: `5" × ${h}"`, diametroCm: pulg(5), alturaCm: pulg(h), piezasCaja: null, imagen: `cil-optico-${h}` })) },
  { slug: "cilindro-con-tapa", nombre: "Cilindro con Tapa", categoria: "cilindros", acabado: "liso", imagenes: ["tapa-juego", "tapa-10", "tapa-8", "tapa-6"], usos: ["hogar", "recuerdos"], descripcion: "Frasco cilíndrico con tapa de vidrio, 3.5 pulgadas de diámetro. Por medida o en juego de tres.", variantes: [
    ...[6, 8, 10].map((h) => ({ clave: `CIL-TAPA-${h}`, nombre: `3.5" × ${h}"`, diametroCm: pulg(3.5), alturaCm: pulg(h), piezasCaja: null, imagen: `tapa-${h}` })),
    { clave: "CIL-TAPA-JGO3", nombre: 'Juego de 3 (6", 8" y 10")', diametroCm: pulg(3.5), alturaCm: null, piezasCaja: null, imagen: "tapa-juego" } ] },
  { slug: "candle-light-cup", nombre: "Candle Light Cup", categoria: "cilindros", acabado: "liso", imagenes: ["candle", "candle-gde"], usos: ["velas", "eventos", "recuerdos"], descripcion: "Vaso bajo para velita o para vaciar tu propia vela.", variantes: [
    { clave: "CANDLE-CH", nombre: "Regular", diametroCm: null, alturaCm: null, piezasCaja: 48, imagen: "candle" },
    { clave: "CANDLE-GDE", nombre: "Grande", diametroCm: null, alturaCm: null, piezasCaja: 48, imagen: "candle-gde" } ] },

  // Peceras
  { slug: "pecera", nombre: "Pecera", categoria: "peceras", acabado: "liso", forma: "pecera", destacado: true, imagenes: ["pecera-8", "pecera-12", "pecera-4"], usos: ["centros-de-mesa", "eventos", "velas", "terrarios"], descripcion: "Esfera de boca abierta en ocho tamaños, de la mini a la número 12.", variantes: [
    ["Mini", null, null, null], ["No. 3", null, null, null], ["No. 4", 10.3, 7.5, 24], ["No. 5", 12.5, 10, 24], ["No. 6", 15, 11.5, 24], ["No. 8", 19.5, 16, 12], ["No. 10", 25, 20, 4], ["No. 12", 30, 24, 4],
  ].map(([nombre, diametroCm, alturaCm, piezasCaja]) => { const n = nombre.replace("No. ", ""); return { clave: `PEC-${n.toUpperCase()}`, nombre, diametroCm, alturaCm, piezasCaja, imagen: ["Mini", "3"].includes(n) ? null : `pecera-${n}` }; }) },
  { slug: "pecera-optica", nombre: "Pecera Óptica", categoria: "peceras", acabado: "optico", forma: "pecera", imagenes: ["pecera-opt"], usos: ["centros-de-mesa", "eventos", "velas"], descripcion: "Pecera de gajos ópticos: con agua o vela proyecta luz sobre la mesa.", variantes: [
    { clave: "PEC-OPT-5", nombre: "No. 5", diametroCm: 15, alturaCm: 12, piezasCaja: 24, imagen: "pecera-opt-5" },
    { clave: "PEC-OPT-6", nombre: "No. 6", diametroCm: 20, alturaCm: 16, piezasCaja: 24, imagen: "pecera-opt" },
    { clave: "PEC-OPT-8", nombre: "No. 8", diametroCm: 30, alturaCm: 23, piezasCaja: 12, imagen: "pecera-opt" } ] },

  // Copas
  ...[
    ["campanera", "Copa Campañera", 8, 11, null, "Boca ancha y baja, para brindis y postres."],
    ["regia", "Copa Regia", 6.5, 15, null, "Copa de agua o vino de uso diario."],
    ["margarita", "Copa Margarita", 11.4, 15.4, null, "Doble cuerpo clásico, con borde amplio para escarchar."],
    ["89", "Copa No. 89", 7.5, 18, null, "Cuerpo alto de pie corto, para agua, cerveza o micheladas."],
    ["martini", "Copa Martini", 11, 15, null, "Cono abierto sobre tallo de vidrio verde."],
    ["700", "Copa 700", 7.5, 12.5, null, "Globo de pie corto."],
    ["campana", "Copa Campana", 10, 17, null, "Cáliz alto y recto sobre tallo largo."],
    ["huracan", "Copa Huracán", 6, 18, null, "Silueta curva para coctelería tropical."],
    ["conaquera", "Copa Coñaquera", 5, 10, 48, "Globo clásico para brandy y coñac."],
    ["8000", "Copa 8000", 11, 18, 48, "Globo grande de pie corto, para coctelería o centros de mesa."],
    ["jerez", "Copa Jerez", 4.5, 12, 48, "Copa pequeña para jerez, digestivo o degustación."],
    ["tinto", "Copa Vino Tinto", 5, 10, 48, "Copa de vino con tallo de vidrio verde."],
  ].map(([k, nombre, d, a, p, descripcion]) => ({ slug: `copa-${k === "tinto" ? "vino-tinto" : k}`, nombre, categoria: "copas", acabado: "liso", destacado: k === "margarita", imagenes: [`copa-${k}`], usos: ["bares-y-restaurantes", "hogar"], descripcion, variantes: una(`COPA-${k.toUpperCase()}`, d, a, p) })),

  // Capelos y más
  { slug: "capelo-22", nombre: "Capelo No. 22", categoria: "capelos", acabado: "liso", imagenes: ["capelo", "capelo-2"], usos: ["recuerdos", "hogar"], descripcion: "Domo alto de vidrio para exhibir flor preservada, figuras o recuerdos.", variantes: una("CAP-22", null, null, 24) },
  { slug: "burbuja-r6", nombre: "Burbuja R-6", categoria: "capelos", acabado: "liso", imagenes: ["burbuja-2", "burbuja"], usos: ["recuerdos", "terrarios", "hogar"], descripcion: "Esfera de cuello corto, para terrario, esfera de recuerdo o capelo redondo.", variantes: una("BUR-R6", null, null, 24) },
  { slug: "terrario-chico", nombre: "Terrario Chico", categoria: "capelos", acabado: "liso", destacado: true, imagenes: ["terrario-2", "terrario"], usos: ["terrarios", "recuerdos"], descripcion: "Gota con ventana y gancho de vidrio, para colgar o apoyar.", variantes: una("TER-CH", null, null, 24) },
  { slug: "bombilla-tubo-globo", nombre: "Bombilla Tubo Globo", categoria: "capelos", acabado: "liso", imagenes: ["tubo-globo"], usos: ["velas", "hogar"], descripcion: "Bombilla para quinqué o para proteger la vela del viento.", variantes: una("BOM-TUBO", 12.5, 23, 40) },
  { slug: "bombilla-bombay", nombre: "Bombilla Bombay", categoria: "capelos", acabado: "liso", imagenes: ["bombilla-bombay"], usos: ["velas", "hogar"], descripcion: "Bombilla de boca abierta y base perlada para candelero.", variantes: una("BOM-BOMBAY", null, null, 24) },

  // Artesanales
  { slug: "canasta-cisne", nombre: "Canasta Cisne", categoria: "artesanal", acabado: "artesanal", destacado: true, imagenes: ["cisne"], usos: ["centros-de-mesa", "recuerdos", "hogar"], descripcion: "Cisne de vidrio con cuerpo hueco para flor, dulces o centro de mesa.", variantes: tallas("CAN-CISNE", CMG) },
  { slug: "canasta-sombrero", nombre: "Canasta Sombrero", categoria: "artesanal", acabado: "artesanal", imagenes: ["sombrero"], usos: ["centros-de-mesa", "recuerdos"], descripcion: "Canasta de ala ancha con asa de vidrio.", variantes: tallas("CAN-SOMBRERO", CMG) },
  { slug: "canasta-olan", nombre: "Canasta Olán", categoria: "artesanal", acabado: "artesanal", imagenes: ["olan"], usos: ["centros-de-mesa", "recuerdos"], descripcion: "Canasta de borde ondulado, base texturizada y asa alta.", variantes: tallas("CAN-OLAN", CMG) },
  { slug: "canasta-angel", nombre: "Canasta Ángel", categoria: "artesanal", acabado: "artesanal", imagenes: ["canasta-angel"], usos: ["recuerdos", "florerias"], descripcion: "Figura de ángel que funciona como florero pequeño.", variantes: tallas("CAN-ANGEL", [["Chico", 24], ["Mediano", 12]]) },
  { slug: "angel-serafin", nombre: "Ángel Serafín", categoria: "artesanal", acabado: "artesanal", imagenes: ["angel-serafin"], usos: ["recuerdos", "hogar"], descripcion: "Ángel de vidrio de cuerpo entero.", variantes: tallas("ANG-SERAFIN", [["Chico", 12]]) },
  { slug: "concha", nombre: "Concha", categoria: "artesanal", acabado: "artesanal", imagenes: ["conchas"], usos: ["florerias", "centros-de-mesa"], descripcion: "Florero modelado con boca en forma de concha.", variantes: tallas("CONCHA", CMG) },
  { slug: "concha-con-flor", nombre: "Concha con Flor", categoria: "artesanal", acabado: "artesanal", imagenes: ["concha-flor"], usos: ["eventos", "florerias"], descripcion: "Florero alto de boca plana sobre base de concha, en tres alturas.", variantes: tallas("CONCHA-FLOR", [["40", 6], ["60", 6], ["70", 6]]) },
  { slug: "concha-alcatraz", nombre: "Concha Alcatraz", categoria: "artesanal", acabado: "artesanal", imagenes: ["concha-alcatraz"], usos: ["eventos", "florerias"], descripcion: "Florero alto con boca de alcatraz sobre base de concha, en tres alturas.", variantes: tallas("CONCHA-ALC", [["40", 6], ["60", 6], ["70", 6]]) },
  { slug: "yarda-bola", nombre: "Yarda Bola", categoria: "artesanal", acabado: "artesanal", imagenes: ["yarda-bola"], usos: ["eventos", "florerias"], descripcion: "Tubo largo sobre base de esfera, para tallo alto. En tres alturas.", variantes: tallas("YARDA-BOLA", [["40", 6], ["60", 6], ["70", 6]]) },
];
