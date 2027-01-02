import type { Category, Currency, Product } from "../types";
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

function validateColors(raw: unknown, issues: string[]): ShopColorsConfig {
  const src = isObject(raw) ? raw : {};
  const d = DEFAULT_SHOP_CONFIG.colores;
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

function validateNavList(raw: unknown, campo: string, issues: string[]): NavItemConfig[] {
  if (!Array.isArray(raw)) {
    issues.push(`${campo}: falta la lista; se usó la navegación predeterminada`);
    return DEFAULT_SHOP_CONFIG.navegacion;
  }
  const items = raw.map(validateNavItem).filter((i): i is NavItemConfig => i !== null);
  if (items.length === 0) {
    issues.push(`${campo}: lista vacía o inválida; se usó la navegación predeterminada`);
    return DEFAULT_SHOP_CONFIG.navegacion;
  }
  return items;
}

function validateSections(raw: unknown, issues: string[]): HomeSectionConfig[] {
  const seccionesRaw = isObject(raw) && Array.isArray(raw.secciones) ? raw.secciones : undefined;
  if (!seccionesRaw) {
    issues.push("inicio.secciones: falta la configuración; se usaron las secciones predeterminadas");
    return DEFAULT_SHOP_CONFIG.inicio.secciones;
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
    issues.push("inicio.secciones: ninguna sección válida; se usaron las predeterminadas");
    return DEFAULT_SHOP_CONFIG.inicio.secciones;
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

function validateMonedas(raw: unknown, monedaBase: string, issues: string[]): { monedas: Currency[]; monedaBase: string } {
  if (!Array.isArray(raw)) {
    issues.push("monedas: falta la lista; se usó la moneda predeterminada");
    return { monedas: DEFAULT_SHOP_CONFIG.monedas, monedaBase: DEFAULT_SHOP_CONFIG.monedaBase };
  }
  const monedas = raw.map(validateCurrency).filter((m): m is Currency => m !== null);
  if (monedas.length === 0) {
    issues.push("monedas: lista vacía o inválida; se usó la moneda predeterminada");
    return { monedas: DEFAULT_SHOP_CONFIG.monedas, monedaBase: DEFAULT_SHOP_CONFIG.monedaBase };
  }
  const baseValida = monedas.some((m) => m.code === monedaBase) ? monedaBase : monedas[0].code;
  return { monedas, monedaBase: baseValida };
}

/**
 * Valida y normaliza la configuración de tienda cruda.
 * Devuelve siempre un `ShopConfig` completo + los avisos generados.
 */
export function validateShopConfig(raw: unknown): { value: ShopConfig; issues: string[] } {
  const issues: string[] = [];
  if (!isObject(raw)) {
    issues.push("configuración de tienda: payload vacío o inválido; se usó la configuración predeterminada");
    return { value: DEFAULT_SHOP_CONFIG, issues };
  }

  const nombre = strOrUndefined(raw.nombre);
  if (!nombre) issues.push("nombre: falta el nombre de la tienda; se usó el predeterminado");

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
    issues.push("tipografia.principal: falta la tipografía principal; se usó la predeterminada");
  }

  const seoRaw = isObject(raw.seo) ? raw.seo : {};
  const mantenimientoRaw = isObject(raw.mantenimiento) ? raw.mantenimiento : {};
  const { monedas, monedaBase } = validateMonedas(raw.monedas, str(raw.monedaBase, "USD"), issues);

  const value: ShopConfig = {
    nombre: nombre ?? DEFAULT_SHOP_CONFIG.nombre,
    logo: str(raw.logo, DEFAULT_SHOP_CONFIG.logo),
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
    enlacesFooter: validateNavList(raw.enlacesFooter, "enlacesFooter", issues),
    navegacion: validateNavList(raw.navegacion, "navegacion", issues),
    hero: {
      titulo: heroTitulo ?? "",
      subtitulo: strOrUndefined(heroRaw.subtitulo) ?? "",
      imagen: strOrUndefined(heroRaw.imagen),
      imagenAlt: strOrUndefined(heroRaw.imagenAlt),
      destacado: strOrUndefined(heroRaw.destacado),
    },
    colores: validateColors(raw.colores, issues),
    tipografia: {
      principal: tipografiaPrincipal ?? DEFAULT_SHOP_CONFIG.tipografia.principal,
      encabezados: strOrUndefined(tipografiaRaw.encabezados),
      secundaria: strOrUndefined(tipografiaRaw.secundaria),
    },
    inicio: { secciones: validateSections(raw.inicio, issues) },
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

/** Valida la lista de productos cruda; descarta elementos inválidos. */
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
    const price = typeof item.price === "number" && item.price >= 0 ? item.price : null;
    if (id === null || !title || price === null) {
      issues.push(`productos[${idx}]: faltan campos obligatorios (id, title, price); descartado`);
      return;
    }
    const currency = validateCurrency(item.currency) ?? DEFAULT_SHOP_CONFIG.monedas[0];
    value.push({
      ...(item as unknown as Product),
      id,
      title,
      price,
      shortDescription: str(item.shortDescription, ""),
      longDescription: str(item.longDescription, ""),
      image: str(item.image, ""),
      images: Array.isArray(item.images) ? (item.images as Product["images"]) : [],
      rating: num(item.rating, 0),
      reviews: num(item.reviews, 0),
      category: str(item.category, ""),
      stock: num(item.stock, 0),
      sku: str(item.sku, ""),
      attributes: Array.isArray(item.attributes) ? (item.attributes as Product["attributes"]) : [],
      tags: Array.isArray(item.tags) ? (item.tags as string[]) : [],
      isFeatured: bool(item.isFeatured, false),
      isOnSale: bool(item.isOnSale, false),
      salesCount: num(item.salesCount, 0),
      currency,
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