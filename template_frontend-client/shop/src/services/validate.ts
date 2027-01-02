import type {
  Category,
  Currency,
  Product,
  ProductAttribute,
  ProductImage,
  ProductVariant,
} from "../types";
import type {
  HomeSectionConfig,
  NavItemConfig,
  ShopColorsConfig,
  ShopConfig,
  ShopData,
  ShopPayload,
} from "./types";

/**
 * Validación y normalización de datos externos (CMS/backend).
 *
 * Regla: una configuración incompleta o inválida NUNCA debe romper la
 * presentación de la tienda. Cada campo se valida de forma independiente;
 * si falta o es inválido, se usa el valor predeterminado seguro y se registra
 * un aviso en `issues` para el equipo de integración.
 *
 * No se usa una librería de validación (Zod u otra) para no agregar
 * dependencias: el contrato es pequeño y estable, y la validación propia
 * mantiene el bundle ligero.
 */

const HEX_RE = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;

/** Valores predeterminados seguros (neutrales, no identidad de ninguna tienda). */
export const DEFAULT_SHOP_CONFIG: ShopConfig = {
  nombre: "Mi Tienda",
  logo: "",
  logoAlt: "",
  whatsapp: "",
  contacto: {},
  enlacesFooter: [],
  navegacion: [
    { label: "Inicio", href: "/" },
    { label: "Catálogo", href: "/productos" },
    { label: "Contacto", href: "/contacto" },
  ],
  hero: { titulo: "", subtitulo: "" },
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
  tipografia: { principal: '"DM Sans", system-ui, sans-serif' },
  inicio: { secciones: [{ tipo: "mas-vendidos" }, { tipo: "promociones" }] },
  seo: {},
  mantenimiento: { activo: false },
  monedaBase: "USD",
  monedas: [{ code: "USD", symbol: "$", name: "Dólar", rate: 1 }],
};

const isObject = (v: unknown): v is Record<string, unknown> =>
  typeof v === "object" && v !== null && !Array.isArray(v);

const str = (v: unknown, fallback: string): string =>
  typeof v === "string" && v.trim().length > 0 ? v : fallback;

const strOrUndefined = (v: unknown): string | undefined =>
  typeof v === "string" && v.trim().length > 0 ? v : undefined;

const hex = (v: unknown, fallback: string, campo: string, issues: string[]): string => {
  if (typeof v === "string" && HEX_RE.test(v)) return v;
  if (v !== undefined) issues.push(`colores.${campo}: valor inválido; se usó el predeterminado`);
  return fallback;
};

const bool = (v: unknown, fallback: boolean): boolean =>
  typeof v === "boolean" ? v : fallback;

const num = (v: unknown, fallback: number): number =>
  typeof v === "number" && Number.isFinite(v) ? v : fallback;

function validateColors(raw: unknown, issues: string[], base: ShopConfig): ShopColorsConfig {
  const src = isObject(raw) ? raw : {};
  const d = base.colores;
  if (!isObject(raw)) issues.push("colores: falta la configuración de colores; se usaron los predeterminados");
  return {
    fondo: hex(src.fondo, d.fondo, "fondo", issues),
    superficie: hex(src.superficie, d.superficie, "superficie", issues),
    texto: hex(src.texto, d.texto, "texto", issues),
    secundario: hex(src.secundario, d.secundario, "secundario", issues),
    acento: hex(src.acento, d.acento, "acento", issues),
    footer: hex(src.footer, d.footer, "footer", issues),
    surfaceHover: hex(src.surfaceHover, d.surfaceHover, "surfaceHover", issues),
    acentoOscuro: hex(src.acentoOscuro, d.acentoOscuro, "acentoOscuro", issues),
    acentoClaro: hex(src.acentoClaro, d.acentoClaro, "acentoClaro", issues),
    textoSuave: hex(src.textoSuave, d.textoSuave, "textoSuave", issues),
    borde: hex(src.borde, d.borde, "borde", issues),
    estrella: hex(src.estrella, d.estrella, "estrella", issues),
    estrellaVacia: hex(src.estrellaVacia, d.estrellaVacia, "estrellaVacia", issues),
    whatsapp: hex(src.whatsapp, d.whatsapp, "whatsapp", issues),
    whatsappOscuro: hex(src.whatsappOscuro, d.whatsappOscuro, "whatsappOscuro", issues),
  };
}

function validateNavItem(raw: unknown): NavItemConfig | null {
  if (!isObject(raw)) return null;
  const label = strOrUndefined(raw.label);
  const href = strOrUndefined(raw.href);
  if (!label || !href) return null;
  return { label, href, visible: bool(raw.visible, true) };
}

function validateNavList(raw: unknown, campo: string, issues: string[], base: ShopConfig): NavItemConfig[] {
  if (!Array.isArray(raw)) {
    issues.push(`${campo}: falta la lista; se usó la navegación de respaldo`);
    return base.navegacion;
  }
  const items = raw.map(validateNavItem).filter((i): i is NavItemConfig => i !== null);
  if (items.length === 0) {
    issues.push(`${campo}: lista vacía o inválida; se usó la navegación de respaldo`);
    return base.navegacion;
  }
  return items;
}

function validateSections(raw: unknown, issues: string[], base: ShopConfig): HomeSectionConfig[] {
  const seccionesRaw = isObject(raw) && Array.isArray(raw.secciones) ? raw.secciones : undefined;
  if (!seccionesRaw) {
    issues.push("inicio.secciones: falta la configuración; se usaron las secciones de respaldo");
    return base.inicio.secciones;
  }
  const tiposValidos = ["mas-vendidos", "promociones"] as const;
  const secciones = seccionesRaw
    .filter(isObject)
    .map((s): HomeSectionConfig | null => {
      const tipo =
        typeof s.tipo === "string"
          ? tiposValidos.find((t) => t === s.tipo) ?? null
          : null;
      if (!tipo) return null;
      return { tipo, visible: bool(s.visible, true) };
    })
    .filter((s): s is HomeSectionConfig => s !== null);
  if (secciones.length === 0) {
    issues.push("inicio.secciones: ninguna sección válida; se usaron las secciones de respaldo");
    return base.inicio.secciones;
  }
  return secciones;
}

function validateCurrency(raw: unknown): Currency | null {
  if (!isObject(raw)) return null;
  const code = strOrUndefined(raw.code);
  const symbol = strOrUndefined(raw.symbol);
  const name = strOrUndefined(raw.name);
  const rate = typeof raw.rate === "number" && raw.rate > 0 ? raw.rate : null;
  if (!code || !symbol || !name || rate === null) return null;
  return { code, symbol, name, rate };
}

function validateMonedas(raw: unknown, monedaBase: string, issues: string[], base: ShopConfig): { monedas: Currency[]; monedaBase: string } {
  if (!Array.isArray(raw)) {
    issues.push("monedas: falta la lista; se usó la moneda de respaldo");
    return { monedas: base.monedas, monedaBase: base.monedaBase };
  }
  const monedas = raw.map(validateCurrency).filter((m): m is Currency => m !== null);
  if (monedas.length === 0) {
    issues.push("monedas: lista vacía o inválida; se usó la moneda de respaldo");
    return { monedas: base.monedas, monedaBase: base.monedaBase };
  }
  const baseValida = monedas.some((m) => m.code === monedaBase) ? monedaBase : monedas[0].code;
  return { monedas, monedaBase: baseValida };
}

/**
 * Valida y normaliza la configuración de tienda cruda.
 * Devuelve siempre un `ShopConfig` completo + los avisos generados.
 *
 * `base` es la configuración sobre la que recaen los campos faltantes o
 * inválidos. Por defecto son los valores predeterminados del template; al
 * validar una vista previa se pasa la configuración publicada, de modo que un
 * campo inválido del borrador conserve el valor publicado en lugar de caer en
 * el default del template (AUD3-07).
 */
export function validateShopConfig(
  raw: unknown,
  base: ShopConfig = DEFAULT_SHOP_CONFIG,
): { value: ShopConfig; issues: string[] } {
  const issues: string[] = [];
  if (!isObject(raw)) {
    issues.push("configuración de tienda: payload vacío o inválido; se usó la configuración de respaldo");
    return { value: base, issues };
  }

  const nombre = strOrUndefined(raw.nombre);
  if (!nombre) issues.push("nombre: falta el nombre de la tienda; se usó el de respaldo");

  const heroRaw = isObject(raw.hero) ? raw.hero : {};
  const heroTitulo = strOrUndefined(heroRaw.titulo);
  if (!heroTitulo) issues.push("hero.titulo: falta el título del hero");

  const contactoRaw = isObject(raw.contacto) ? raw.contacto : {};
  const ubicacionRaw = isObject(contactoRaw.ubicacion) ? contactoRaw.ubicacion : undefined;
  const ubicacion =
    ubicacionRaw &&
    typeof ubicacionRaw.lat === "number" &&
    typeof ubicacionRaw.lng === "number"
      ? { lat: ubicacionRaw.lat, lng: ubicacionRaw.lng }
      : undefined;

  const tipografiaRaw = isObject(raw.tipografia) ? raw.tipografia : {};
  const tipografiaPrincipal = strOrUndefined(tipografiaRaw.principal);
  if (!tipografiaPrincipal) {
    issues.push("tipografia.principal: falta la tipografía principal; se usó la de respaldo");
  }

  const seoRaw = isObject(raw.seo) ? raw.seo : {};
  const mantenimientoRaw = isObject(raw.mantenimiento) ? raw.mantenimiento : {};
  const { monedas, monedaBase } = validateMonedas(raw.monedas, str(raw.monedaBase, "USD"), issues, base);

  const value: ShopConfig = {
    nombre: nombre ?? base.nombre,
    logo: str(raw.logo, base.logo),
    logoAlt: str(raw.logoAlt, ""),
    whatsapp: str(raw.whatsapp, ""),
    empresaDesarrolladora: strOrUndefined(raw.empresaDesarrolladora),
    contacto: {
      telefono: strOrUndefined(contactoRaw.telefono),
      email: strOrUndefined(contactoRaw.email),
      direccion: strOrUndefined(contactoRaw.direccion),
      horario: strOrUndefined(contactoRaw.horario),
      whatsappLabel: strOrUndefined(contactoRaw.whatsappLabel),
      ubicacion,
    },
    enlacesFooter: validateNavList(raw.enlacesFooter, "enlacesFooter", issues, base),
    navegacion: validateNavList(raw.navegacion, "navegacion", issues, base),
    hero: {
      titulo: heroTitulo ?? "",
      subtitulo: strOrUndefined(heroRaw.subtitulo) ?? "",
      imagen: strOrUndefined(heroRaw.imagen),
      imagenAlt: strOrUndefined(heroRaw.imagenAlt),
      destacado: strOrUndefined(heroRaw.destacado),
    },
    colores: validateColors(raw.colores, issues, base),
    tipografia: {
      principal: tipografiaPrincipal ?? base.tipografia.principal,
      encabezados: strOrUndefined(tipografiaRaw.encabezados),
      secundaria: strOrUndefined(tipografiaRaw.secundaria),
    },
    inicio: { secciones: validateSections(raw.inicio, issues, base) },
    seo: {
      titulo: strOrUndefined(seoRaw.titulo),
      descripcion: strOrUndefined(seoRaw.descripcion),
      imagen: strOrUndefined(seoRaw.imagen),
      urlCanonica: strOrUndefined(seoRaw.urlCanonica),
    },
    mantenimiento: { activo: bool(mantenimientoRaw.activo, false) },
    monedaBase,
    monedas,
  };

  return { value, issues };
}

/** Número finito no negativo; si no lo es, usa el respaldo. */
const nonNegFinite = (v: unknown, fallback: number): number =>
  typeof v === "number" && Number.isFinite(v) && v >= 0 ? v : fallback;

/**
 * Número finito no negativo opcional: `undefined` si falta; el valor si es
 * válido; `undefined` + aviso si está presente pero es inválido (se omite en
 * vez de dejar que un número corrupto llegue a los componentes).
 */
function optionalNonNegFinite(
  v: unknown,
  campo: string,
  idx: number,
  issues: string[],
): number | undefined {
  if (v === undefined || v === null) return undefined;
  if (typeof v === "number" && Number.isFinite(v) && v >= 0) return v;
  issues.push(`productos[${idx}].${campo}: número inválido; se omitió`);
  return undefined;
}

/**
 * Fecha ISO válida opcional. Una fecha inválida se omite: si se conservara,
 * `getPrecioVigente` la trataría como "sin fecha" y activaría la promoción
 * indebidamente (NaN es falsy).
 */
function optionalIsoDate(
  v: unknown,
  campo: string,
  idx: number,
  issues: string[],
): string | undefined {
  if (v === undefined || v === null) return undefined;
  if (typeof v === "string" && Number.isFinite(Date.parse(v))) return v;
  issues.push(`productos[${idx}].${campo}: fecha inválida; se omitió`);
  return undefined;
}

/** Atributos {name, value}: conserva solo pares con ambos campos no vacíos. */
function validateAttributes(raw: unknown): ProductAttribute[] {
  if (!Array.isArray(raw)) return [];
  const out: ProductAttribute[] = [];
  for (const a of raw) {
    if (!isObject(a)) continue;
    const name = strOrUndefined(a.name);
    const value = strOrUndefined(a.value);
    if (name && value) out.push({ name, value });
  }
  return out;
}

/** Arreglos de strings (tags, colors): conserva solo strings no vacíos. */
function validateStringArray(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  return raw.filter((x): x is string => typeof x === "string" && x.trim().length > 0);
}

/** Imágenes: descarta las que no tengan `src` no vacío; `alt` siempre string. */
function validateImages(raw: unknown): ProductImage[] {
  if (!Array.isArray(raw)) return [];
  const out: ProductImage[] = [];
  for (const img of raw) {
    if (!isObject(img)) continue;
    const src = strOrUndefined(img.src);
    if (!src) continue;
    out.push({ src, alt: str(img.alt, ""), isPrimary: bool(img.isPrimary, false) });
  }
  return out;
}

/**
 * Variantes: conserva solo las válidas (id, sku y price finito ≥ 0).
 * Un array de variantes presente pero sin elementos válidos queda vacío;
 * los componentes ya manejan `variants ?? []` y `variants?.[0]`.
 */
function validateVariants(
  raw: unknown,
  idx: number,
  issues: string[],
): ProductVariant[] | undefined {
  if (!Array.isArray(raw)) return undefined;
  const out: ProductVariant[] = [];
  raw.forEach((v, vi) => {
    if (!isObject(v)) {
      issues.push(`productos[${idx}].variants[${vi}]: inválida; descartada`);
      return;
    }
    const vid = strOrUndefined(v.id);
    const sku = strOrUndefined(v.sku);
    const price =
      typeof v.price === "number" && Number.isFinite(v.price) && v.price >= 0
        ? v.price
        : null;
    if (!vid || !sku || price === null) {
      issues.push(`productos[${idx}].variants[${vi}]: faltan campos (id, sku, price); descartada`);
      return;
    }
    out.push({
      id: vid,
      sku,
      attributes: validateAttributes(v.attributes),
      price,
      stock: nonNegFinite(v.stock, 0),
      image: strOrUndefined(v.image),
    });
  });
  return out;
}

/** Dimensiones {width, height, depth}: solo si las tres son finitas ≥ 0. */
function validateDimensions(raw: unknown): Product["dimensions"] {
  if (!isObject(raw)) return undefined;
  const ok = (x: unknown): x is number =>
    typeof x === "number" && Number.isFinite(x) && x >= 0;
  const { width, height, depth } = raw;
  if (ok(width) && ok(height) && ok(depth)) return { width, height, depth };
  return undefined;
}

/**
 * Valida la lista de productos cruda. El `Product` se construye de forma
 * explícita (sin copiar el objeto crudo) para que ningún campo anidado o
 * numérico no validado llegue a los componentes: datos externos incorrectos
 * se normalizan o descartan con un aviso, nunca rompen el renderizado.
 */
export function validateProducts(raw: unknown): { value: Product[]; issues: string[] } {
  const issues: string[] = [];
  if (!Array.isArray(raw)) {
    issues.push("productos: payload vacío o inválido; catálogo vacío");
    return { value: [], issues };
  }
  const value: Product[] = [];
  raw.forEach((item, idx) => {
    if (!isObject(item)) {
      issues.push(`productos[${idx}]: elemento inválido; descartado`);
      return;
    }
    const id = typeof item.id === "number" || typeof item.id === "string" ? item.id : null;
    const title = strOrUndefined(item.title);
    const price =
      typeof item.price === "number" && Number.isFinite(item.price) && item.price >= 0
        ? item.price
        : null;
    if (id === null || !title || price === null) {
      issues.push(`productos[${idx}]: faltan campos obligatorios (id, title, price); descartado`);
      return;
    }
    const salePrice = optionalNonNegFinite(item.salePrice, "salePrice", idx, issues);
    const promoStart = optionalIsoDate(item.promoStart, "promoStart", idx, issues);
    const promoEnd = optionalIsoDate(item.promoEnd, "promoEnd", idx, issues);
    // Coherencia temporal: si el fin es anterior al inicio, la promoción nunca
    // se muestra (comportamiento seguro); se registra el aviso y se conservan
    // las fechas para no activar una promo al omitirlas.
    if (promoStart && promoEnd && Date.parse(promoEnd) < Date.parse(promoStart)) {
      issues.push(`productos[${idx}]: promoEnd anterior a promoStart; la promoción no se mostrará`);
    }
    value.push({
      id,
      title,
      description: strOrUndefined(item.description),
      shortDescription: str(item.shortDescription, ""),
      longDescription: str(item.longDescription, ""),
      image: str(item.image, ""),
      images: validateImages(item.images),
      variants: validateVariants(item.variants, idx, issues),
      rating: num(item.rating, 0),
      reviews: num(item.reviews, 0),
      price,
      salePrice,
      category: str(item.category, ""),
      categoryId: strOrUndefined(item.categoryId),
      currency: validateCurrency(item.currency) ?? DEFAULT_SHOP_CONFIG.monedas[0],
      stock: nonNegFinite(item.stock, 0),
      sku: str(item.sku, ""),
      attributes: validateAttributes(item.attributes),
      tags: validateStringArray(item.tags),
      isFeatured: bool(item.isFeatured, false),
      isOnSale: bool(item.isOnSale, false),
      weight: optionalNonNegFinite(item.weight, "weight", idx, issues),
      dimensions: validateDimensions(item.dimensions),
      salesCount: nonNegFinite(item.salesCount, 0),
      promoStart,
      promoEnd,
      colors: validateStringArray(item.colors),
    });
  });
  return { value, issues };
}

/** Valida la lista de categorías cruda; descarta elementos inválidos. */
export function validateCategories(raw: unknown): { value: Category[]; issues: string[] } {
  const issues: string[] = [];
  if (!Array.isArray(raw)) {
    issues.push("categorías: payload vacío o inválido; categorías vacías");
    return { value: [], issues };
  }
  const value: Category[] = [];
  raw.forEach((item, idx) => {
    if (!isObject(item)) {
      issues.push(`categorias[${idx}]: elemento inválido; descartada`);
      return;
    }
    const id = strOrUndefined(item.id);
    const name = strOrUndefined(item.name);
    const slug = strOrUndefined(item.slug);
    if (!id || !name || !slug) {
      issues.push(`categorias[${idx}]: faltan campos obligatorios (id, name, slug); descartada`);
      return;
    }
    value.push({
      ...(item as unknown as Category),
      id,
      name,
      slug,
      parentId: strOrUndefined(item.parentId),
      image: strOrUndefined(item.image),
    });
  });
  return { value, issues };
}

/** Fusiona profundamente dos objetos (usado para aplicar overrides de vista previa). */
export function deepMerge<T>(base: T, override: unknown): T {
  if (!isObject(base) || !isObject(override)) return (override === undefined ? base : (override as T));
  const result: Record<string, unknown> = { ...(base as Record<string, unknown>) };
  for (const key of Object.keys(override)) {
    const baseVal = result[key];
    const overVal = override[key];
    result[key] = isObject(baseVal) && isObject(overVal) ? deepMerge(baseVal, overVal) : overVal;
  }
  return result as T;
}

/** Valida un payload crudo completo y produce `ShopData`. */
export function validateShopData(payload: ShopPayload): ShopData {
  const configResult = validateShopConfig(payload.config);
  const productsResult = validateProducts(payload.products);
  const categoriesResult = validateCategories(payload.categories);
  return {
    config: configResult.value,
    products: productsResult.value,
    categories: categoriesResult.value,
    issues: [...configResult.issues, ...productsResult.issues, ...categoriesResult.issues],
  };
}