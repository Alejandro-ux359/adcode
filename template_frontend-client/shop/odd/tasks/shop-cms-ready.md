# Shop CMS-Ready — Corrección y estabilización arquitectónica

Objetivo: corregir las 15 deficiencias de la segunda auditoría técnica del template de tienda ADCode, conservando diseño visual, funcionalidades y dependencias existentes.
Rama: `feat/shop-cms-ready` · Estrategia de entrega: work-unit commits · Runner: `npm run lint`, `npx tsc -b --noEmit`, `npm run build`.

## Specs

- S1: "Los datos de contacto de la tienda están duplicados entre cms.mock.ts y contacto.config.ts... establece una única fuente de verdad." (también WHATSAPP_NUMBER duplicado en cms.mock.ts, contacto.config.ts, SearchBar.tsx, Banner.tsx, BannerSimple.tsx — estos tres últimos huérfanos verificados)
- S2: "Los colores se definen tanto en index.css como en ThemeProvider... Establece una única fuente de verdad... conserva valores de respaldo cuando sean realmente necesarios."
- S3: "Implementa un ErrorBoundary reutilizable que proteja las rutas principales... opción para reintentar o regresar y evitar mostrar información técnica sensible... No debe ocultar errores durante el desarrollo."
- S4: "Crea una arquitectura de acceso a datos... fuente mock, fuente HTTP preparada, interfaz común, configuración/productos/categorías, gestión centralizada de errores. Los componentes deben consumir esta capa y no importar directamente los archivos mock."
- S5: "Implementa validación de estructuras y datos externos... Los datos inválidos deben gestionarse de forma controlada, utilizando valores predeterminados seguros." (sin dependencias nuevas: validación propia tipada)
- S6: "Prepara una gestión consistente de los estados: cargando, datos disponibles, sin resultados, error de conexión, error de respuesta, configuración incompleta... Evita introducir pantallas de carga innecesarias cuando los datos estén disponibles inmediatamente."
- S7: "Prepara una configuración tipográfica dinámica... tipografía principal, secundaria, encabezados... actualiza tanto los componentes MUI como los estilos CSS."
- S8: "Traslada la definición del menú a la configuración de la tienda... nombres, destinos, visibilidad y orden."
- S9: "Estructura declarativa que permita activar o desactivar secciones de la página de inicio, modificar su orden y configurar sus opciones."
- S10: "colores de respaldo hardcodeados en tailwind.config.js... utiliza variables CSS como fuente de verdad."
- S11: "Prepara una gestión dinámica de SEO por tienda... Elimina la dependencia de la identidad fija de Madera Fina. Conserva valores predeterminados razonables."
- S12: "Prepara una arquitectura que permita recibir una configuración temporal y renderizar la tienda con ella sin sobrescribir la configuración publicada... No inventes mecanismos de autenticación ni endpoints."
- S13: "Prepara los adaptadores y las interfaces necesarios para conectar el backend cuando exista su contrato. No inventes rutas API."
- S14: "Prepara la arquitectura para recibir el estado de mantenimiento desde la configuración remota... Mantén un mecanismo de respaldo local para desarrollo."
- S15: "Prepara la resolución de identidad de tienda mediante el contexto de ejecución... Deja documentados los requisitos de integración."

Reglas: conservar diseño visual, no eliminar funcionalidades, no cambiar versiones, no reescribir componentes completos, sin dependencias innecesarias, no inventar contratos externos.

## Tasks

- T1 (S1,S4,S5,S13,S15): Capa de servicios: types, errors, validate, sources/mock, sources/http, shopIdentity, preview, facade. Extender cmsConfig (contacto completo, navegacion, inicio.secciones, seo, tipografia, mantenimiento, colores extendidos). Inline. — HECHO
- T2 (S1): Unificar contacto: ContactoPage desde config; eliminar contacto.config.ts y WHATSAPP_NUMBER de cms.mock (referencias verificadas). Inline. — HECHO (contacto.config.ts y data/product.ts eliminados tras verificación de cero referencias)
- T3 (S4,S6): ShopContext + ShopProvider (init síncrono en mock) + DataStates + wiring main.tsx. Inline. — HECHO
- T4 (S2,S7,S10): palette.ts como proyección var(); createShopTheme(config); ThemeProvider proyecta todas las variables + fuentes; tailwind.config.js con variables; index.css sin :root duplicado. Inline. — HECHO
- T5 (S4,S8,S9): Componentes a useShop: Navbar (menú dinámico), Hero, Footer, HomePage (secciones declarativas), ProductsPage, ProductDetailPage, SearchDialog, ProductGrid, OfertasCarousel, FilterPanel, CartDrawer, CartContext (monedas), whatsapp.ts (parámetro). Inline. — HECHO
- T6 (S3,S11,S14): ErrorBoundary + SeoManager + index.html neutro + mantenimiento remoto en App.tsx. Inline. — HECHO
- T7: Validación final (lint, tsc, build), búsqueda de referencias obsoletas, informe. Inline. — HECHO: ESLint 0/0, tsc limpio, build 622ms, dev server HTTP 200 sirviendo código actual.

## Log

- L1: Solicitud original del usuario (fase de corrección y estabilización con 15 problemas, reglas innegociables y validación final obligatoria). Ver hilo de conversación.
- L2: Decisiones técnicas: validación propia sin Zod (regla 7: no dependencias innecesarias); colores extendidos en config.colores como única fuente; palette.ts proyecta variables CSS con fallbacks (0 cambios en 18 consumidores); fuente HTTP como esqueleto documentado sin endpoints inventados; preview vía sessionStorage (mecanismo de inyección lo define el CMS); SearchBar/Banner/BannerSimple/WhatsAppButton verificados como huérfanos (se documentan, no se eliminan); tsconfig sin `strict` se documenta como riesgo pendiente (no se activa por invasivo).
- L3 (2027-01-01): Implementación completa. Extras verificados: FilterPanel tiene un setState-durante-render preexistente (`if (isMobileOpen && !isRendered) setIsRendered(true)`) que ESLint no marca; se documenta, no se corrige (fuera de alcance, riesgo de regresión). index.html pasó de 28KB a 1.3KB (JSON-LD de 23 productos y token de verificación de Google eliminados; SeoManager inyecta LocalBusiness por tienda). Bundle: 413.98 kB (gzip 123.79 kB) vs 397.93 kB previos (+16 kB por la capa de datos). Commit: feat(shop-cms-ready).
- L4 (2027-01-02): Resolución de los 11 hallazgos de la tercera auditoría (AUD3-01..AUD3-11). Decisions: (a) identidad de tienda observable con `useSyncExternalStore` (`setShopIdentity`/`subscribeShopIdentity`) — ShopProvider limpia y recarga al cambiar de identidad, el cleanup `cancelled` invalida respuestas tardías; (b) carrito aislado por tienda con claves `shop_cart_v2:<tienda>`/`shop_currency:<tienda>` + fallback de migración desde las claves legacy, marcador `CartState.store` para no persistir estado de la tienda anterior y hidratación gateada por `status === "ready"` (sin setState en efectos: solo `dispatch`); (c) `validateShopConfig(raw, base)` con base configurable — la preview usa la config publicada como respaldo de campos inválidos (un campo inválido del borrador conserva el valor publicado, no cae al default del template); (d) validación profunda de productos (salePrice/fechas/variantes/imágenes/atributos/numéricos finitos no negativos, construcción explícita sin spread del crudo); (e) SeoManager elimina etiquetas de campos ausentes (nada de metadatos heredados); (f) ErrorBoundary se resetea con `resetSignal` (ruta) sin remount; (g) mensajes de error seguros por tipo (`safeErrorMessageFor`) con detalle técnico solo en consola; (h) AUD3-11 ya estaba resuelto (`<Detalle key={id}>` reinicia estado, presente desde el commit base) — verificado, no modificado; (i) strict activado en tsconfig.app.json con 0 errores (probe TS2322 confirma que aplica); (j) eliminados 6 huérfanos (FilterPanel, ProductGrid, SearchBar, Banner, BannerSimple, WhatsAppButton — verificados sin refs estáticas/dinámicas/lazy, resuelven AUD3-03 y AUD3-09). Pruebas: 20/20 validación productos, 13/13 preview+mensajes, mock 12 productos 0 issues. ESLint 0/0, tsc strict 0, build 1.92s bundle 417.05 kB (gzip 124.86 kB).