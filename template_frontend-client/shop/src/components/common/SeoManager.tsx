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
 * No renderiza nada (componente invisible).
 */
function setMetaByName(name: string, content: string | undefined) {
  if (!content) return;
  let el = document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.name = name;
    document.head.appendChild(el);
  }
  el.content = content;
}

function setMetaByProperty(property: string, content: string | undefined) {
  if (!content) return;
  let el = document.querySelector<HTMLMetaElement>(`meta[property="${property}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute("property", property);
    document.head.appendChild(el);
  }
  el.content = content;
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
    if (config.seo.imagen) setMetaByProperty("og:image", config.seo.imagen);
    setMetaByProperty("og:type", "website");

    // URL canónica (si la configuración la define).
    if (config.seo.urlCanonica) {
      let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      if (!link) {
        link = document.createElement("link");
        link.rel = "canonical";
        document.head.appendChild(link);
      }
      link.href = config.seo.urlCanonica;
    }

    // Theme-color con el acento de la tienda.
    setMetaByName("theme-color", config.colores.acento);

    // Favicon con el logo de la tienda.
    if (config.logo) {
      const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
      if (icon) icon.href = config.logo;
    }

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