import type { Category, Currency, Product } from "../types";

/**
 * Contrato de configuración de una tienda (ADCode CMS).
 *
 * Esta es la ÚNICA forma en que los componentes consumen la configuración:
 * nunca directamente desde los archivos mock. La fuente de datos activa
 * (mock o HTTP) entrega un payload crudo que pasa por la validación de
 * `services/validate.ts`, que produce un `ShopConfig` completo con valores
 * predeterminados seguros para todo campo faltante o inválido.
 */

export interface ShopColorsConfig {
  fondo: string;
  superficie: string;
  texto: string;
  secundario: string;
  acento: string;
  footer: string;
  surfaceHover: string;
  acentoOscuro: string;
  acentoClaro: string;
  textoSuave: string;
  borde: string;
  estrella: string;
  estrellaVacia: string;
  whatsapp: string;
  whatsappOscuro: string;
}

export interface ShopTypographyConfig {
  /** Fuente principal (cuerpo de texto y, por defecto, encabezados). */
  principal: string;
  /** Fuente opcional para encabezados; si se omite, usan `principal`. */
  encabezados?: string;
  /** Fuente display (clases Tailwind `font-display`). */
  secundaria?: string;
}

export interface NavItemConfig {
  label: string;
  href: string;
  /** Si se define como `false`, el elemento no se renderiza. */
  visible?: boolean;
}

export type HomeSectionTipo = "mas-vendidos" | "promociones";

export interface HomeSectionConfig {
  tipo: HomeSectionTipo;
  visible?: boolean;
}

export interface ShopHeroConfig {
  titulo: string;
  subtitulo: string;
  imagen?: string;
  imagenAlt?: string;
  /** Texto destacado (overline) sobre el título. Si se omite, no se muestra. */
  destacado?: string;
}

export interface ShopContactoConfig {
  telefono?: string;
  email?: string;
  direccion?: string;
  horario?: string;
  whatsappLabel?: string;
  ubicacion?: { lat: number; lng: number };
}

export interface ShopSeoConfig {
  titulo?: string;
  descripcion?: string;
  imagen?: string;
  urlCanonica?: string;
}

export interface ShopConfig {
  nombre: string;
  logo: string;
  logoAlt: string;
  /** Número de WhatsApp en formato internacional, solo dígitos. */
  whatsapp: string;
  empresaDesarrolladora?: string;
  contacto: ShopContactoConfig;
  enlacesFooter: NavItemConfig[];
  navegacion: NavItemConfig[];
  hero: ShopHeroConfig;
  colores: ShopColorsConfig;
  tipografia: ShopTypographyConfig;
  inicio: { secciones: HomeSectionConfig[] };
  seo: ShopSeoConfig;
  mantenimiento: { activo: boolean };
  monedaBase: string;
  monedas: Currency[];
}

/** Estado del ciclo de vida de los datos de la tienda. */
export type ShopDataStatus = "loading" | "ready" | "error";

/** Datos de tienda ya validados y normalizados. */
export interface ShopData {
  config: ShopConfig;
  products: Product[];
  categories: Category[];
  /**
   * Avisos de validación (configuración incompleta, elementos descartados).
   * No rompen la presentación: se documentan para el equipo de integración.
   */
  issues: string[];
}

/** Payload crudo entregado por una fuente de datos, antes de validar. */
export interface ShopPayload {
  config: unknown;
  products: unknown;
  categories: unknown;
}

/** Identidad de la tienda en el contexto de ejecución actual. */
export interface ShopIdentity {
  /**
   * Identificador de tienda. `undefined` hasta que el contrato del backend
   * ADCode defina cómo se resuelve (ver `services/shopIdentity.ts`).
   */
  shopId?: string;
}

/** Fuente de datos intercambiable (mock para desarrollo, HTTP para CMS). */
export interface DataSource {
  kind: "mock" | "http";
  /** Carga completa de los datos de la tienda. */
  load(identity: ShopIdentity): Promise<ShopPayload>;
  /**
   * Carga síncrona opcional para fuentes con datos disponibles de inmediato
   * (mock). Permite evitar pantallas de carga innecesarias: el proveedor de
   * tienda inicializa su estado sin flash de "cargando".
   */
  loadSync?(identity: ShopIdentity): ShopPayload;
}