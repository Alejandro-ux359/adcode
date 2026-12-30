import { cmsConfig } from "../data/cms.mock";

export interface LineaPedido {
  categoria: string;
  nombre: string;
  cantidad: number;
  opciones?: string;
}

/** Enlace de WhatsApp con el pedido agrupado por categoría. */
export function urlPedido(lineas: LineaPedido[], total: string): string {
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

  return `https://wa.me/${cmsConfig.whatsapp}?text=${encodeURIComponent(mensaje)}`;
}