# Tienda de productos tipo Amazon/Shein/Temu + Panel de administración

**Objective**: Convertir `shop` (React + TS + Vite) en una tienda de productos estilo Amazon/Shein/Temu y crear `panel_admin` donde el cliente pueda editar banner, fotos de productos, nombre, precio, moneda, categorías de moneda y categorías de productos.

**Branch**: `feat/tienda-productos-panel-admin` (desde `main`)

**Delivery strategy**: `ask-on-risk` (default). Forecast: >400 authored changed lines.

**Test runner**: `npm run build` (tsc + vite build), `npm run lint` (eslint), per-task focused checks.

## Specs

S1: "convertir shop en una tienda de productos similar a amazon, shein o temu"
S2: "panel_admin va hacer el panel de administracion donde el cliente podra cambiar el banner"
S3: "foto de productos"
S4: "nombre precio"
S5: "moneda categorias de monedas"
S6: "categoria de productos"

## Tasks

T1 — S1 — explorar y documentar estado actual de shop (rutas, componentes, datos hardcodeados, Firebase) — inline — commit pendiente — HECHO (explorado, Firebase eliminado, componentes mapeados)
T1b — S1 — reorganizar estructura de carpetas de shop (ui, layout, products, cart, checkout, common, context, hooks, data, utils) — inline — HECHO (archivos movidos, imports corregidos y verificados, StarRating renombrado, tsc limpio)
T2 — S1 — arquitectura de tienda: tipos genéricos (Product, Category, Currency, Cart, CartItem con variantes/atributos), categorías y monedas — inline — HECHO (tipos en src/types, datos en src/data, build limpio)
T3 — S1 — implementar carrito de compras (agregar, quitar, cantidad, total, localStorage, CartDrawer) — inline — HECHO (CartContext, CartItem, CartSummary, CartDrawer, Navbar con contador)
T2 — S1 — arquitectura de tienda: carrito, página detalle de producto, checkout — inline —
T3 — S1 — implementar carrito de compras (agregar, quitar, cantidad, total) — inline — Risk: none
T4 — S1 — implementar página detalle de producto con galería de imágenes — inline — Risk: none
T5 — S1 — implementar checkout / finalización de compra — inline — Risk: none
T6 — S5 — concepto de moneda y conversor de precios en shop — inline — Risk: none
T7 — S2-S6 — crear panel_admin (React + Vite nuevo, app vacía) — writer (nueva app, varios archivos) — Risk: none
T8 — S2 — administración de banner (subir/cambiar banner principal) — writer — Risk: none
T9 — S3,S4 — administración de productos (foto, nombre, precio, categoría) — writer — Risk: none
T10 — S5 — administración de monedas y categorías de moneda — writer — Risk: none
T12 — S6 — administración de categorías de productos — writer — Risk: none
T13 — S1-S6 — pruebas funcionales, build y lint de shop y panel_admin — inline — Risk: none

## Log

L1: "de aqui de estas carpetas solo me interesa la carpeta de shop y la carpeta de panel_admin, analisa, revisalo y dame un reporte para el cumplimiento de la siguiente tarea"
L2 (2026-12-29): usuario confirma alcance — convertir shop en tienda tipo Amazon/Shein/Temu; panel_admin para editar banner, foto de productos, nombre, precio, moneda, categorías de moneda y categorías de productos.
L3 (2026-12-29): se elimina Firebase (firebase.js, firebase.json, dependencias firebase/firebase-tools) porque shop será una plantilla genérica sin backend atado.
L4 (2026-12-29): build verificado con `npm run build` (tsc -b + vite build) → exit 0. Aprendizajes: verbatimModuleSyntax obliga a separar type imports de value imports cuando comparten nombre; rutas relativas hay que reajustar al mover archivos de carpeta; itemCount/total viven en el valor del contexto, no en el reducer state.
