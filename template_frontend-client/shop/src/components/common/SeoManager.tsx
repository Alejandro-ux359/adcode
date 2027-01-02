import { useEffect } from "react";
import { useShop } from "../../context/ShopContext";

/**
 * SEO dinámico por tienda.
 *
 * Proyecta la configuración SEO de la tienda (ShopConfig.seo) en el
 * documento: título, descripción, Open Graph, URL canónica, favicon,
 * theme-color y datos estructurados LocalBusiness. Elimina la dependencia de
 * una identidad fija en index.html: el HTML base solo contiene valores
 * predeterminados razonables y este componente los actualiza en runtime
 * según la tienda servida (también aplica a la vista previa).
 *
 * Regla de limpieza: si un campo no existe en la configuración actual, la
 * etiqueta correspondiente se ELIMINA del documento (en lugar de conservar el
 * valor de la tienda anterior). Así una tienda nunca hereda metadatos de
 * otra. Las etiquetas se buscan antes de crearlas, nunca se duplican.
 *
 * No renderiza nada (componente invisible).
 */
function setMetaByName(name: string, content: string | undefined) {
  const el = document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
  if (!content) {
    el?.remove();
    return;
  }
  if (el) {
    el.content = content;
    return;
  }
  const nuevo = document.createElement("meta");
  nuevo.name = name;
  nuevo.content = content;
  document.head.appendChild(nuevo);
}

function setMetaByProperty(property: string, content: string | undefined) {
  const el = document.querySelector<HTMLMetaElement>(`meta[property="${property}"]`);
  if (!content) {
    el?.remove();
    return;
  }
  if (el) {
    el.content = content;
    return;
  }
  const nuevo = document.createElement("meta");
  nuevo.setAttribute("property", property);
  nuevo.content = content;
  document.head.appendChild(nuevo);
}

function setLinkRel(rel: string, href: string | undefined) {
  const el = document.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!href) {
    el?.remove();
    return;
  }
  if (el) {
    el.href = href;
    return;
  }
  const nuevo = document.createElement("link");
  nuevo.rel = rel;
  nuevo.href = href;
  document.head.appendChild(nuevo);
}

const LD_JSON_ID = "adcode-seo-jsonld";

export function SeoManager() {
  const { config } = useShop();

  useEffect(() => {
    const titulo = config.seo.titulo ?? config.nombre;
    const descripcion = config.seo.descripcion;

    document.title = titulo;
    setMetaByName("description", descripcion);
    setMetaByProperty("og:title", titulo);
    setMetaByProperty("og:description", descripcion);
    setMetaByProperty("og:image", config.seo.imagen);
    setMetaByProperty("og:type", "website");

    // URL canónica: se elimina si la configuración actual no la define.
    setLinkRel("canonical", config.seo.urlCanonica);

    // Theme-color con el acento de la tienda.
    setMetaByName("theme-color", config.colores.acento);

    // Favicon con el logo de la tienda; sin logo, se retira el enlace.
    setLinkRel("icon", config.logo || undefined);

    // Datos estructurados LocalBusiness generados desde la configuración.
    const ldLocalBusiness = {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      name: config.nombre,
      ...(descripcion ? { description: descripcion } : {}),
      ...(config.seo.urlCanonica ? { url: config.seo.urlCanonica } : {}),
      ...(config.seo.imagen ? { image: config.seo.imagen } : {}),
      ...(config.contacto.telefono ? { telephone: config.contacto.telefono } : {}),
      ...(config.contacto.email ? { email: config.contacto.email } : {}),
      ...(config.contacto.direccion
        ? { address: config.contacto.direccion }
        : {}),
      ...(config.contacto.horario ? { openingHours: config.contacto.horario } : {}),
      ...(config.contacto.ubicacion
        ? {
            geo: {
              "@type": "GeoCoordinates",
              latitude: config.contacto.ubicacion.lat,
              longitude: config.contacto.ubicacion.lng,
            },
          }
        : {}),
    };
    let script = document.getElementById(LD_JSON_ID) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement("script");
      script.type = "application/ld+json";
      script.id = LD_JSON_ID;
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(ldLocalBusiness);
  }, [config]);

  return null;
}

export default SeoManager;