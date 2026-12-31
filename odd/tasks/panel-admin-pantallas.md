# Panel admin — pantallas Productos, Tema, Diseño del tema y Configuración

**Objective**: Construir solo lo visual (sin lógica ni handlers) de las pantallas 2.png, 3.png, 4.png y 5.png en `panel_admin`, fieles al mockup y descompuestas en componentes reutilizables.

**Branch**: sin rama nueva (cambios en working tree actual). **Delivery strategy**: ask-on-risk. **Test runner**: `npm run build`, `npm run lint` y captura headless Chromium vs mockup.

## Specs

S1: "productos es la imagen 2 ... y la imagen bolsos que esta en public/image/page"
S2: "tema es la imagen 3 ... y la imagen theme que esta en public/image/page"
S3: "diseño de tema es la imagen 4 ... y la imagen tablet_pencil que esta en public/image/page"
S4: "configuracion es la imagen 5 ... y la imagen setting que esta en public/image/page"
S5: "Necesito que seas fiel al diseño cuando termines una pasa para la otra pantalla, recuerda todo por componente para que sea reutilizable"

## Tasks

T1 — S5 — primitivos reutilizables (PageHero, ActionButton, IconButton, SearchField, SelectPill, PillTabs, ToggleSwitch, TextField, Pagination, VisualCheckbox) — inline — Risk: none
T2 — S1 — pantalla Productos (hero bolsos, stats, filtros, tabla, paginación) — inline — Risk: none
T3 — S2 — pantalla Tema (hero theme, tabs, búsqueda, tarjetas de temas con preview) — inline — Risk: none
T4 — S3 — pantalla Diseño del tema (hero tablet_pencil, toolbar, componentes, preview tienda, opciones) — inline — Risk: none
T5 — S4 — pantalla Configuración (hero setting, tabs, tarjetas info/general/redes/notificaciones) — inline — Risk: none
T6 — S1-S5 — build, lint y comparación visual contra mockups — inline — Risk: none

## Log

L1: "productos es la imagen 2 que esta en /home/alejandro/.Mis_Cosas/adcode/template_frontend-panel y la imagen bolsos que esta en public/image/page - tema es la imagen 3 ... theme ... - diseño de tema es la imagen 4 ... tablet_pencil ... - configuracion es la imagen 5 ... setting ... Necesito que seas fiel al diseño cuando termines una pasa para la otra pantalla, recuerda todo por componente para que sea reutilizable, tienes permisos para ir a esas direccion y trabajar sin necesidad de esperar mi confirmacion. Procede con la implementacion"
