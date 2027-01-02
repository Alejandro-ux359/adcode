import type { Product } from "../types";

const imageBase = "/products";

/**
 * Única fuente de verdad del CMS (mock mientras no exista API real).
 * Todo lo que se muestra en la tienda (nombre, logo, hero, beneficios,
 * colores, monedas, contacto, productos) debe leerse de aquí o de la API.
 */
export const cmsConfig = {
  nombre: "Madera Fina",
  logo: "/logo/logomf.webp",
  logoAlt: "Logo Madera Fina",
  whatsapp: "5351234567",
  empresaDesarrolladora: "ADCode",
  contacto: {
    telefono: "+54 9 11 2345-6789",
    email: "info@mitienda.com",
    direccion: "Av. Siempre Viva 123, Ciudad",
    horario: "Lunes a sábado: 9:00 – 18:00",
    whatsappLabel: "+53 51 234567",
    ubicacion: { lat: 23.1346, lng: -82.3776 },
  },
  enlacesFooter: [
    { label: "Inicio", href: "/" },
    { label: "Catálogo", href: "/productos" },
    { label: "Contacto", href: "#contacto" },
  ],
  // Menú principal de la tienda (Navbar). El CMS controla label, href,
  // visibilidad y orden. `visible` omitido equivale a visible.
  navegacion: [
    { label: "Inicio", href: "/" },
    { label: "Catálogo", href: "/productos" },
    { label: "Contacto", href: "/contacto" },
  ],
  hero: {
    titulo: "Descubre productos únicos",
    subtitulo:
      "Calidad, estilo y diseño para cada momento de tu vida. Explora nuestro catálogo y encuentra lo que necesitas.",
    imagen: "/products/portaVinodetras.png",
    imagenAlt: "Hero principal",
    destacado: "ENVÍOS A TODO EL PAÍS",
  },
  // Paleta completa de la tienda. Única fuente de verdad de los colores:
  // el ThemeProvider la proyecta como variables CSS que leen MUI y Tailwind.
  colores: {
    fondo: "#FAF7F1",
    superficie: "#FFFFFF",
    texto: "#1C1612",
    secundario: "#6B5E52",
    acento: "#B85C2E",
    footer: "#1C1612",
    surfaceHover: "#f5f0e8",
    acentoOscuro: "#a35a2e",
    acentoClaro: "#f0d4b8",
    textoSuave: "#9a8778",
    borde: "#e8ddd0",
    estrella: "#d4a03c",
    estrellaVacia: "#d9d0c5",
    whatsapp: "#25d366",
    whatsappOscuro: "#1da851",
  },
  // Tipografías de la tienda. `principal` aplica a todo el texto MUI;
  // `encabezados` es opcional (si se omite, los encabezados usan `principal`);
  // `secundaria` es la fuente display (clases Tailwind font-display).
  tipografia: {
    principal: '"DM Sans", system-ui, sans-serif',
    encabezados: undefined as string | undefined,
    secundaria: '"Playfair Display", Georgia, serif',
  },
  // Secciones de la página de inicio: tipo, visibilidad y orden.
  inicio: {
    secciones: [
      { tipo: "mas-vendidos" as const },
      { tipo: "promociones" as const },
    ],
  },
  // SEO por tienda. SeoManager lo proyecta en document head en runtime.
  seo: {
    titulo: "Madera Fina — Artesanía en Madera | Llaveros, Repisas y Más",
    descripcion:
      "Artesanía en madera fina hecha a mano. Llaveros de madera, repisas, portaobjetos, mesas y decoración artesanal. Productos únicos de carpintería artesanal que embellecen tu hogar. ¡Pide el tuyo por WhatsApp!",
    imagen: "/banner/bannerHome.webp",
    urlCanonica: undefined as string | undefined,
  },
  // Modo mantenimiento. El CMS lo controla remotamente; `activoLocal` es el
  // respaldo para desarrollo (ver src/lib/mantenimiento.ts).
  mantenimiento: {
    activo: false,
  },
  monedaBase: "USD",
  monedas: [
    { code: "USD", symbol: "$", name: "Dólar Estadounidense", rate: 1 },
    { code: "CUP", symbol: "$", name: "Peso Cubano", rate: 1 },
    { code: "EUR", symbol: "€", name: "Euro", rate: 0.92 },
  ],
} as const;

export type CmsCurrency = (typeof cmsConfig.monedas)[number];

/**
 * Devuelve el precio vigente de un producto.
 * - Promo vencida o futura → precio normal.
 * - Sin fechas de promoción → promo activa (si salePrice < price).
 * Es la única función de precio; la usan tarjeta, carrito, WhatsApp y ProductsPage.
 */
export function getPrecioVigente(product: Product): number {
  const tienePromo = product.salePrice != null && product.salePrice < product.price;
  if (!tienePromo) return product.price;

  const now = Date.now();
  const start = product.promoStart ? new Date(product.promoStart).getTime() : null;
  const end = product.promoEnd ? new Date(product.promoEnd).getTime() : null;

  // Sin fechas = promo activa.
  if (!start && !end) return product.salePrice!;

  const vigente = (!start || now >= start) && (!end || now <= end);
  return vigente ? product.salePrice! : product.price;
}

/**
 * Productos del catálogo. Nombres, categorías y descripciones corregidos
 * según cada imagen. Incluye productos con salesCount, promoción vigente,
 * promoción vencida y sin ventas para probar los escenarios de aceptación.
 */
export const products: Product[] = [
  // ---------- Llaveros ----------
  {
    id: 1,
    title: "Llavero Home Madera",
    shortDescription: "Llavero tallado a mano en madera de cedro con forma de casa.",
    longDescription:
      "Llavero artesanal en madera de cedro, diseñado con forma de casa. Pieza única hecha a mano ideal para llaves o como detalle decorativo.",
    image: `${imageBase}/llaveroHome.webp`,
    images: [
      { src: `${imageBase}/llaveroHome.webp`, alt: "Llavero casa madera", isPrimary: true },
    ],
    variants: [
      { id: "v1-1", sku: "LLAV-HOME-001", attributes: [{ name: "Madera", value: "Cedro" }], price: 18, stock: 40 },
    ],
    rating: 4.8,
    reviews: 24,
    price: 18,
    salePrice: 12,
    category: "Accesorios",
    categoryId: "6",
    currency: { code: "USD", symbol: "$", name: "Dólar Estadounidense", rate: 1 },
    stock: 40,
    sku: "LLAV-HOME",
    attributes: [{ name: "Madera", value: "Cedro" }],
    colors: ["natural"],
    tags: ["llavero", "madera", "cedro", "artesanía"],
    isFeatured: false,
    isOnSale: true,
    salesCount: 30,
    promoStart: "2026-02-01",
    promoEnd: "2027-12-31",
    weight: 0.05,
  },
  {
    id: 2,
    title: "Llavero Búho Madera",
    shortDescription: "Llavero artesanal en madera con forma de búho.",
    longDescription:
      "Llavero tallado en madera con diseño de búho. Acabado natural y liviano, ideal como regalo o accesorio diario.",
    image: `${imageBase}/llaveroBuho.webp`,
    images: [
      { src: `${imageBase}/llaveroBuho.webp`, alt: "Llavero búho madera", isPrimary: true },
    ],
    variants: [
      { id: "v2-1", sku: "LLAV-BUHO-001", attributes: [{ name: "Madera", value: "Pino" }], price: 22, stock: 30 },
    ],
    rating: 4.6,
    reviews: 18,
    price: 22,
    salePrice: 14,
    category: "Accesorios",
    categoryId: "6",
    currency: { code: "USD", symbol: "$", name: "Dólar Estadounidense", rate: 1 },
    stock: 30,
    sku: "LLAV-BUHO",
    attributes: [{ name: "Madera", value: "Pino" }],
    colors: ["natural"],
    tags: ["llavero", "búho", "madera", "artesanía"],
    isFeatured: false,
    isOnSale: true,
    salesCount: 18,
    promoStart: "2026-03-01",
    promoEnd: "2027-12-31",
    weight: 0.05,
  },
  {
    id: 3,
    title: "Llavero Café Madera",
    shortDescription: "Llavero de madera con diseño de taza de café.",
    longDescription:
      "Llavero artesanal en madera con forma de taza de café. Diseño minimalista y acabado natural.",
    image: `${imageBase}/llaveroCoffee.webp`,
    images: [
      { src: `${imageBase}/llaveroCoffee.webp`, alt: "Llavero café madera", isPrimary: true },
    ],
    variants: [
      { id: "v3-1", sku: "LLAV-CAFE-001", attributes: [{ name: "Madera", value: "Cedro" }], price: 15, stock: 25 },
    ],
    rating: 4.5,
    reviews: 12,
    price: 15,
    category: "Accesorios",
    categoryId: "6",
    currency: { code: "USD", symbol: "$", name: "Dólar Estadounidense", rate: 1 },
    stock: 25,
    sku: "LLAV-CAFE",
    attributes: [{ name: "Madera", value: "Cedro" }],
    colors: ["natural"],
    tags: ["llavero", "café", "madera", "artesanía"],
    isFeatured: false,
    isOnSale: false,
    salesCount: 12,
    weight: 0.05,
  },
  {
    id: 4,
    title: "Llavero Casa Madera",
    shortDescription: "Llavero de madera con diseño de casita.",
    longDescription:
      "Llavero tallado en madera con forma de casita. Pieza decorativa hecha a mano con detalles tallados.",
    image: `${imageBase}/llaveroCasa.webp`,
    images: [
      { src: `${imageBase}/llaveroCasa.webp`, alt: "Llavero casa madera", isPrimary: true },
    ],
    variants: [
      { id: "v4-1", sku: "LLAV-CASA-001", attributes: [{ name: "Madera", value: "Pino" }], price: 16, stock: 28 },
    ],
    rating: 4.7,
    reviews: 20,
    price: 16,
    category: "Accesorios",
    categoryId: "6",
    currency: { code: "USD", symbol: "$", name: "Dólar Estadounidense", rate: 1 },
    stock: 28,
    sku: "LLAV-CASA",
    attributes: [{ name: "Madera", value: "Pino" }],
    colors: ["natural"],
    tags: ["llavero", "casa", "madera", "artesanía"],
    isFeatured: false,
    isOnSale: false,
    salesCount: 25,
    weight: 0.05,
  },
  // ---------- Repisas ----------
  {
    id: 5,
    title: "Repisa Madera Simple",
    shortDescription: "Repisa de madera natural, acabado rústico.",
    longDescription:
      "Repisa de madera maciza con acabado rústico. Ideal para decorar paredes y exhibir objetos pequeños.",
    image: `${imageBase}/repisa.webp`,
    images: [
      { src: `${imageBase}/repisa.webp`, alt: "Repisa madera simple", isPrimary: true },
    ],
    variants: [
      { id: "v5-1", sku: "REPISA-SIMPLE-001", attributes: [{ name: "Madera", value: "Pino tratado" }], price: 45, stock: 15 },
    ],
    rating: 4.9,
    reviews: 15,
    price: 45,
    category: "Hogar",
    categoryId: "4",
    currency: { code: "USD", symbol: "$", name: "Dólar Estadounidense", rate: 1 },
    stock: 15,
    sku: "REPISA-SIMPLE",
    attributes: [{ name: "Madera", value: "Pino tratado" }],
    colors: ["natural"],
    tags: ["repisa", "madera", "estantería", "hogar"],
    isFeatured: false,
    isOnSale: false,
    salesCount: 20,
    weight: 2.0,
  },
  {
    id: 6,
    title: "Repisa con Adornos",
    shortDescription: "Repisa de madera con espacio para adornos decorativos.",
    longDescription:
      "Repisa artesanal con nichos para adornos. Madera tratada y acabado natural, ideal para salas y recibidores.",
    image: `${imageBase}/repisaAdornos_cleaned.webp`,
    images: [
      { src: `${imageBase}/repisaAdornos_cleaned.webp`, alt: "Repisa con adornos", isPrimary: true },
    ],
    variants: [
      { id: "v6-1", sku: "REPISA-ADORNOS-001", attributes: [{ name: "Madera", value: "Cedro" }], price: 45, stock: 10 },
    ],
    rating: 4.6,
    reviews: 12,
    price: 45,
    salePrice: 32,
    category: "Hogar",
    categoryId: "4",
    currency: { code: "USD", symbol: "$", name: "Dólar Estadounidense", rate: 1 },
    stock: 10,
    sku: "REPISA-ADORNOS",
    attributes: [{ name: "Madera", value: "Cedro" }],
    colors: ["natural", "oscuro"],
    tags: ["repisa", "adornos", "madera", "decoración"],
    isFeatured: false,
    isOnSale: true,
    salesCount: 15,
    promoStart: "2026-04-01",
    promoEnd: "2027-12-31",
    weight: 2.5,
  },
  // ---------- Estantes ----------
  {
    id: 7,
    title: "Estante Madera",
    shortDescription: "Estante de madera para libros y objetos decorativos.",
    longDescription:
      "Estante de madera maciza con varias repisas. Ideal para organizar libros, plantas y objetos decorativos.",
    image: `${imageBase}/estante.webp`,
    images: [
      { src: `${imageBase}/estante.webp`, alt: "Estante madera", isPrimary: true },
    ],
    variants: [
      { id: "v7-1", sku: "ESTANTE-001", attributes: [{ name: "Madera", value: "Pino" }], price: 65, stock: 8 },
    ],
    rating: 4.8,
    reviews: 9,
    price: 65,
    category: "Hogar",
    categoryId: "4",
    currency: { code: "USD", symbol: "$", name: "Dólar Estadounidense", rate: 1 },
    stock: 8,
    sku: "ESTANTE",
    attributes: [{ name: "Madera", value: "Pino" }],
    colors: ["natural", "blanco"],
    tags: ["estante", "madera", "libros", "hogar"],
    isFeatured: false,
    isOnSale: false,
    salesCount: 8,
    weight: 5.0,
  },
  // ---------- Soportes ----------
  {
    id: 8,
    title: "Soporte Móvil Madera",
    shortDescription: "Soporte para celular hecho a mano en madera natural.",
    longDescription:
      "Soporte artesanal para móvil en madera. Diseño ergonómico que permite ver videos y videollamadas cómodamente.",
    image: `${imageBase}/portaMovil.webp`,
    images: [
      { src: `${imageBase}/portaMovil.webp`, alt: "Soporte móvil madera", isPrimary: true },
    ],
    variants: [
      { id: "v8-1", sku: "SOP-MOVIL-001", attributes: [{ name: "Madera", value: "Cedro" }], price: 35, stock: 20 },
    ],
    rating: 4.7,
    reviews: 16,
    price: 35,
    salePrice: 25,
    category: "Tecnología",
    categoryId: "3",
    currency: { code: "USD", symbol: "$", name: "Dólar Estadounidense", rate: 1 },
    stock: 20,
    sku: "SOP-MOVIL",
    attributes: [{ name: "Madera", value: "Cedro" }],
    colors: ["natural"],
    tags: ["soporte", "móvil", "madera", "artesanía"],
    isFeatured: false,
    isOnSale: true,
    salesCount: 22,
    promoStart: "2026-05-01",
    promoEnd: "2027-12-31",
    weight: 0.3,
  },
  // ---------- Portavinos ----------
  {
    id: 9,
    title: "Portavino Madera",
    shortDescription: "Portavino artesanal en madera para una botella.",
    longDescription:
      "Portavino de madera tallada a mano. Diseño clásico para exhibir y guardar una botella de vino.",
    image: `${imageBase}/portavino.webp`,
    images: [
      { src: `${imageBase}/portavino.webp`, alt: "Portavino madera", isPrimary: true },
    ],
    variants: [
      { id: "v9-1", sku: "PORTAVINO-001", attributes: [{ name: "Madera", value: "Pino" }], price: 28, stock: 12 },
    ],
    rating: 4.5,
    reviews: 11,
    price: 28,
    category: "Hogar",
    categoryId: "4",
    currency: { code: "USD", symbol: "$", name: "Dólar Estadounidense", rate: 1 },
    stock: 12,
    sku: "PORTAVINO",
    attributes: [{ name: "Madera", value: "Pino" }],
    colors: ["natural", "rojo"],
    tags: ["portavino", "madera", "vino", "arte"],
    isFeatured: false,
    isOnSale: false,
    salesCount: 10,
    weight: 0.8,
  },
  // ---------- Cocina ----------
  {
    id: 10,
    title: "Tabla de Picar Madera",
    shortDescription: "Tabla de picar artesanal en madera seleccionada.",
    longDescription:
      "Tabla de picar de madera maciza, ideal para cocina. Superficie suave y acabado natural apto para alimentos.",
    image: `${imageBase}/tablaDePicar_cleaned.webp`,
    images: [
      { src: `${imageBase}/tablaDePicar_cleaned.webp`, alt: "Tabla de picar madera", isPrimary: true },
    ],
    variants: [
      { id: "v10-1", sku: "TABLA-001", attributes: [{ name: "Madera", value: "Cedro" }], price: 38, stock: 18 },
    ],
    rating: 4.9,
    reviews: 20,
    price: 38,
    salePrice: 28,
    category: "Hogar",
    categoryId: "4",
    currency: { code: "USD", symbol: "$", name: "Dólar Estadounidense", rate: 1 },
    stock: 18,
    sku: "TABLA",
    attributes: [{ name: "Madera", value: "Cedro" }],
    colors: ["natural", "blanco"],
    tags: ["tabla", "picar", "cocina", "madera"],
    isFeatured: false,
    isOnSale: true,
    salesCount: 14,
    promoStart: "2026-06-01",
    promoEnd: "2027-12-31",
    weight: 0.6,
  },
  // ---------- Cortineros ----------
  {
    id: 11,
    title: "Cortinero Madera",
    shortDescription: "Cortinero artesanal en madera seleccionada.",
    longDescription:
      "Cortinero de madera con diseño sencillo y natural. Ideal para cortinas ligeras en cualquier ambiente.",
    image: `${imageBase}/cortinero.webp`,
    images: [
      { src: `${imageBase}/cortinero.webp`, alt: "Cortinero madera", isPrimary: true },
    ],
    variants: [
      { id: "v11-1", sku: "CORTINERO-001", attributes: [{ name: "Madera", value: "Pino" }], price: 42, stock: 6 },
    ],
    rating: 4.4,
    reviews: 7,
    price: 42,
    category: "Hogar",
    categoryId: "4",
    currency: { code: "USD", symbol: "$", name: "Dólar Estadounidense", rate: 1 },
    stock: 6,
    sku: "CORTINERO",
    attributes: [{ name: "Madera", value: "Pino" }],
    colors: ["natural"],
    tags: ["cortinero", "madera", "cortinas", "hogar"],
    isFeatured: false,
    isOnSale: false,
    salesCount: 0,
    weight: 1.0,
  },
  // ---------- Accesorios ----------
  {
    id: 12,
    title: "Bandeja Madera",
    shortDescription: "Bandeja de madera hecha a mano para servir con estilo.",
    longDescription:
      "Bandeja artesanal de madera para servir bebidas o alimentos. Diseño práctico y acabado natural.",
    image: `${imageBase}/bandejaComida.webp`,
    images: [
      { src: `${imageBase}/bandejaComida.webp`, alt: "Bandeja madera", isPrimary: true },
    ],
    variants: [
      { id: "v12-1", sku: "BANDEJA-001", attributes: [{ name: "Madera", value: "Cedro" }], price: 22, stock: 14 },
    ],
    rating: 4.6,
    reviews: 13,
    price: 22,
    category: "Accesorios",
    categoryId: "6",
    currency: { code: "USD", symbol: "$", name: "Dólar Estadounidense", rate: 1 },
    stock: 14,
    sku: "BANDEJA",
    attributes: [{ name: "Madera", value: "Cedro" }],
    colors: ["natural", "blanco"],
    tags: ["bandeja", "madera", "servir", "arte"],
    isFeatured: false,
    isOnSale: false,
    salesCount: 0,
    weight: 0.7,
  },
];
