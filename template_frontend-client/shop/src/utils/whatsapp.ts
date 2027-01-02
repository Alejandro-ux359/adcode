export interface LineaPedido {
  categoria: string;
  nombre: string;
  cantidad: number;
  opciones?: string;
}

/**
 * Enlace de WhatsApp con el pedido agrupado por categoría.
 *
 * El número de WhatsApp se recibe como parámetro (proveniente de la
 * configuración de la tienda vía `useShop`) para no depender de una fuente
 * fija de módulo. Formato esperado: código de país, solo dígitos.
 */
export function urlPedido(lineas: LineaPedido[], total: string, whatsapp: string): string {
  const grupos = new Map<string, string[]>();
  lineas.forEach(({ categoria, nombre, cantidad, opciones }) => {
    const linea = `- ${nombre}${opciones ? ` (${opciones})` : ""}\n  Cantidad: ${cantidad}`;
    grupos.set(categoria, [...(grupos.get(categoria) ?? []), linea]);
  });

  const mensaje = [
    "Hola, quiero hacer este pedido:",
    ...Array.from(grupos, ([categoria, items]) => `*${categoria}*\n${items.join("\n")}`),
    `*Total: ${total}*`,
  ].join("\n\n");

  return `https://wa.me/${whatsapp}?text=${encodeURIComponent(mensaje)}`;
}