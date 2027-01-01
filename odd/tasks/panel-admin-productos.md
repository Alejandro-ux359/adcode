# Panel Admin — Catálogo de productos funcional

**Objective**: Hacer funcional la página `/productos` de `panel_admin` con CRUD real de productos (agregar, editar, eliminar, buscar, filtrar, paginar) y un tipo `Product` único y consistente.

**Branch**: `feat/panel-admin-productos` (desde `main`)

**Delivery strategy**: `ask-on-risk` (default). Forecast: ~300-400 authored changed lines.

**Test runner**: `npm run build` (tsc + vite build), `npm run lint` (eslint), per-task focused checks.

## Specs

S1: "unificar tipo Product del panel en una sola interfaz (id, name, price, salePrice, categoryId, images, colors, featured, visible, stock, sku)"
S2: "CRUD de productos: agregar, editar, eliminar con confirmación"
S3: "toolbar funcional: búsqueda, filtro por estado/tipo"
S4: "paginación real sobre los datos"
S5: "stat cards calculadas (totales / activas / ocultas)"
S6: "imágenes de producto reales y placeholder"

## Tasks

T1 — S1 — unificar tipo Product en shared/types.ts y products-content.ts — inline — commit pendiente — Risk: item 3 (contrato de tipo compartido)
T2 — S2 — crear formulario de producto (agregar/editar) — inline — Risk: none
T3 — S2 — cablear botón "Agregar producto" para abrir el formulario — inline — Risk: none
T4 — S2 — cablear acción Editar (formulario precargado) — inline — Risk: none
T5 — S2 — cablear acción Eliminar con confirmación — inline — Risk: none
T6 — S3,S4 — cablear toolbar (buscar, filtros) y paginación real — inline — Risk: none
T7 — S5 — stat cards calculadas a partir de los datos — inline — Risk: none
T8 — S6 — reemplazar ProductThumb SVG por imágenes reales/placeholder — inline — Risk: none
T9 — S1-S9 — build y lint de panel_admin — inline — Risk: none

## Log

L1: "usuario prioriza panel_admin para hacer funcional la página de Productos"
L2 (2026-12-31): "ahora vamos hacer la logica funcional toda esa pagina como corresponde, agregar, eleiminar, modificar, filtrar, buscar y demas todo de forma reutilizable" — Implementado inline: CRUD con persistencia en localStorage (`panel.products`), búsqueda, filtros por estado/categoría, orden, filtro de stock bajo, selección múltiple con acciones masivas, detalle, formulario validado (RHF + Zod), diálogo de confirmación y paginación controlada. Reutilizables nuevos: `dialog`, `confirm-dialog`, `select-field`, `SelectPill` con opciones, `VisualCheckbox` controlado, `SearchField` controlado, `TextField` con error, `ActionButton` variante danger. Verificación: `npm run lint` y `npm run build` OK; render headless de página y modal OK. Pendiente: T1 (unificar con `shared/types.ts`, hoy sin uso) y commits/PR.
L3 (2026-12-31): "pero donde esta lo de agregar la imagen" — Agregada subida de imagen real en el formulario (input file, preview, compresión a WebP máx. 720px, quitar imagen), campo `image?` en `Product`, `ProductThumb` muestra la imagen subida y cae al ícono de respaldo si no hay. Verificado con lint, build y captura del modal.
L4 (2026-12-31): "hay que corregir el scroll de agregar producto" + selector de filas por página (5, 10, 15, 20). Modal de producto ahora con header y footer fijos y solo el cuerpo scrolleable (`overflow-hidden` en DialogContent + body `overflow-y-auto overscroll-contain`); tabla agrega props reutilizables `pageSizeOptions` y `onPageSizeChange` con selector en el footer y reinicio a página 1. Verificado con lint, build y capturas a viewport normal y bajo.
