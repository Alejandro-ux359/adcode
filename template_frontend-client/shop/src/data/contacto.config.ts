/**
 * Datos de contacto de la tienda.
 *
 * Único lugar donde se define el número de WhatsApp y los datos de ejemplo
 * de la tienda. Sustituir WHATSAPP_NUMBER por el número real del negocio.
 *
 * Requisitos:
 *  - Formato internacional (código de país incluido).
 *  - Solo dígitos, sin "+", espacios ni guiones.
 */
export const WHATSAPP_NUMBER = "5351234567";

/**
 * Datos de ejemplo de la tienda. Reemplazar con los datos reales.
 */
export const TIENDA = {
  nombre: "Madera Fina",
  whatsapp: WHATSAPP_NUMBER,
  whatsappLabel: "+53 51 234567",
  direccion: "Av. Artesanía 123, Ciudad",
  horario: "Lunes a sábado: 9:00 – 18:00",
  email: "info@maderafina.com",
  ubicacion: { lat: 23.1346, lng: -82.3776 },
} as const;
