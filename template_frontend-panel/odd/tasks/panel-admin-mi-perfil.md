# Panel admin — módulo Mi Perfil

**Objective**: Desarrollar la página "Mi Perfil" del panel de administración ADCode CMS, funcional y visualmente integrada: información personal, fotografía, seguridad (contraseña, TOTP, códigos de recuperación), preferencias (modo oscuro, idioma) e información de la cuenta, con persistencia en localStorage y botón "Guardar cambios" con control de estado sucio.

**Branch**: `feat/panel-admin-mi-perfil`. **Delivery strategy**: ask-on-risk. **Test runner**: `npm run build`, `npm run lint`.

## Specs

S1: "Mi Perfil" — cabecera visual tipo banner con fondo azul claro, bordes redondeados ~14px, altura ~165px, icono de usuario grande a la izquierda, botón circular azul con lápiz sobre el avatar, título "Mi Perfil", descripción "Gestiona tu información personal y la seguridad de tu cuenta.", y al pulsar el lápiz se cambia la fotografía de perfil.

S2: "Información personal" — tarjeta con formulario: Nombre (obligatorio, trimmed, maxlength), Correo electrónico (formato válido, no se modifica directamente la autenticación), Teléfono (opcional, prefijos internacionales), y contenedor independiente de fotografía (avatar ~140px, botón "Cambiar foto", selector de archivos, JPG/JPEG/PNG/WEBP, tamaño máximo, vista previa, cancelar, sustituir, guardar en almacenamiento y asociar URL al perfil, no Base64 en registros de usuario).

S3: "Seguridad" — tres apartados: Contraseña (modal con actual, nueva, confirmar, mostrar/ocultar, validación, coincidencia, mecanismo oficial de autenticación, no texto plano en BD), Doble autenticación TOTP (toggle, secreto único, QR, clave manual, código temporal, activar solo tras verificar, desactivar con confirmación, secreto protegido), Códigos de recuperación (generar solo si TOTP activado, códigos únicos con entropía, almacenar hashes, un solo uso, invalidar tras usarlos, no consultarse en texto plano, regenerar invalida los anteriores).

S4: "Preferencias" — Modo oscuro (toggle, afecta todo el panel, persiste tras cierre de sesión, usa sistema de temas existente) e Idioma del panel (desplegable Español/Inglés, actualiza textos de la interfaz, persiste, no traduce contenido de tienda).

S5: "Información de la cuenta" — tarjeta solo informativa, tres filas: Fecha de registro (valor real), Último acceso (valor real del seguimiento de accesos), Versión del panel (etiqueta azul, fuente centralizada, solo lectura).

S6: "Guardar cambios" — botón esquina inferior derecho, fondo azul intenso, texto blanco, ~44-48px, icono verificación, estados: normal / guardando / éxito / error / sin cambios (deshabilitado), control de dirty state, no guarda operaciones de seguridad con su propio procedimiento.

## Tasks

T1 — S1/S6 — header banner + layout de página (grid 2 columnas) + botón Guardar cambios con dirty state — inline — Risk: none
T2 — S2 — servicio de perfil y persistencia (localStorage), tipos de datos — inline — Risk: item 1 (datos de usuario)
T3 — S2 — tarjeta Información personal (nombre, correo, teléfono) con validación — inline — Risk: item 1
T4 — S2 — subir fotografía de perfil (archivo, vista previa, validación, URL separada del registro) — inline — Risk: item 1
T5 — S4 — tarjeta Preferencias: modo oscuro (toggle app-wide + persistencia) e idioma (selector es/en + persistencia) — inline — Risk: none
T6 — S5 — tarjeta Información de la cuenta (registro, último acceso, versión centralizada) — inline — Risk: none
T7 — S3 — tarjeta Seguridad: cambio de contraseña (modal, hash, validación) — inline — Risk: item 2 (seguridad)
T8 — S3 — tarjeta Seguridad: TOTP (activar/desactivar, secreto, clave manual, verificación) — inline — Risk: item 2
T9 — S3 — tarjeta Seguridad: códigos de recuperación (generar solo con TOTP, hashes, un solo uso, descargar) — inline — Risk: item 2
T10 — S1/S5/S6 — UserAvatar muestra foto del perfil, versión centralizada, último acceso al cargar, build + lint — inline — Risk: none

## Log

L1: "vamos a desarrollar el contenido del profile siguiendo las intrucciones correspondiente" — desarrollo completo del módulo Mi Perfil del ADCode CMS.

L2: [completado] Módulo Mi Perfil implementado e integrado:
- T1 header banner + grid 2 columnas + botón Guardar cambios con dirty state.
- T2 servicio de perfil y persistencia (localStorage), tipos de datos.
- T3 tarjeta Información personal (nombre, correo, teléfono) con validación zod + react-hook-form; fotografía a la derecha de los campos en escritorio (grid 2 columnas) y apilada en móvil.
- T4 subir fotografía de perfil (archivo, vista previa, validación JPG/JPEG/PNG/WEBP ≤2 MB, URL separada del registro de usuario).
- T5 tarjeta Preferencias: modo oscuro (toggle app-wide + persistencia .dark) e idioma (selector es/en + persistencia, i18n ligero).
- T6 tarjeta Información de la cuenta (registro, último acceso, versión centralizada PANEL_VERSION).
- T7 tarjeta Seguridad: cambio de contraseña (modal, hash SHA-256, nunca texto plano, verifica actual).
- T8 tarjeta Seguridad: TOTP real RFC 6238 (Web Crypto HMAC-SHA1, clave secreta, código de 6 dígitos, límite de intentos).
- T9 tarjeta Seguridad: códigos de recuperación (solo con TOTP, confirmación de identidad, códigos únicos con entropía, hashes, un solo uso, copiar/descargar).
- T10 UserAvatar muestra foto del perfil en topbar y sidebar footer, versión centralizada, último acceso al cargar, build + lint limpios.

Riesgos cubiertos: item 1 (datos de usuario) y item 2 (seguridad). No se modificaron sidebar, navegación ni otras páginas.

L3: [ajuste] Tarjeta Información personal: fotografía en el lado derecho de los campos Nombre/Correo/Teléfono en escritorio (grid 2 columnas con separador sutil), apilada en móvil. Quitado import innecesario de Separator.
