import { useEffect, useState, type MouseEvent } from "react";
import { useParams, Link as RouterLink } from "react-router-dom";
import { Box, Breadcrumbs, Button, IconButton, Link, Rating, Typography } from "@mui/material";
import { Add, Remove, ShoppingCart, WhatsApp } from "@mui/icons-material";
import ProductCard from "../components/products/ProductCard";
import { useShop } from "../context/ShopContext";
import { ErrorState, LoadingState } from "../components/common/DataStates";
import { safeErrorMessageFor } from "../services";
import { getPrecioVigente } from "../utils/price";
import { formatPrice } from "../utils/formatPrice";
import { urlPedido } from "../utils/whatsapp";
import { brandPalette } from "../theme/palette";
import { useCart } from "../context/CartContext";

const panel = {
  bgcolor: "#fff",
  border: `1px solid ${brandPalette.border}`,
  borderRadius: "12px",
  p: { xs: 2, md: 3 },
};
const boton = { borderRadius: "999px", py: 1.25, fontWeight: 700, textTransform: "none" };
const botonCarrito = { ...boton, bgcolor: brandPalette.accent, "&:hover": { bgcolor: brandPalette.accentDark } };
const botonWhatsapp = { ...boton, color: "#fff", bgcolor: brandPalette.whatsappDark, "&:hover": { bgcolor: brandPalette.whatsappDark, filter: "brightness(0.9)" } };
const titulo = { fontSize: "1.25rem", fontWeight: 700, color: brandPalette.textPrimary, mb: 2 };

const Detalle = ({ id }: { id?: string }) => {
  const { addItem } = useCart();
  // El catálogo y la configuración provienen de la capa de datos de la tienda.
  const { products, config, status, error, reload } = useShop();
  const product = products.find((p) => String(p.id) === id);

  const [imagen, setImagen] = useState(0);
  const [zoom, setZoom] = useState<string | null>(null);
  const [variantId, setVariantId] = useState(product?.variants?.[0]?.id);
  const [cantidad, setCantidad] = useState(1);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (status === "loading") return <LoadingState message="Cargando el producto…" />;
  if (status === "error") {
    return (
      <ErrorState
        message={error ? safeErrorMessageFor(error.kind) : undefined}
        onRetry={reload}
      />
    );
  }
  if (!product) {
    return (
      <Box sx={{ textAlign: "center", py: 10, px: 2 }}>
        <Typography component="h1" sx={titulo}>Producto no encontrado</Typography>
        <Button component={RouterLink} to="/productos" variant="outlined" sx={boton}>
          Ir al catálogo
        </Button>
      </Box>
    );
  }

  const variants = product.variants ?? [];
  const variant = variants.find((v) => v.id === variantId);
  const precioBase = variant?.price ?? product.price;
  // La oferta del producto se aplica si la variante no tiene un precio propio.
  const precio = precioBase === product.price ? getPrecioVigente(product) : precioBase;
  const enOferta = precio < precioBase;
  const stock = variant?.stock ?? product.stock;
  const agotado = stock <= 0;
  const fotos = product.images.length ? product.images : [{ src: product.image, alt: product.title }];
  const sku = variant?.sku ?? product.sku;
  const opcion = variant?.attributes.map((a) => a.value).join(", ");
  const whatsappUrl = agotado
    ? `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(`Hola, ¿cuándo vuelve a estar disponible "${product.title}" (${product.category})?`)}`
    : urlPedido(
        [{ categoria: product.category, nombre: product.title, cantidad, opciones: variant?.attributes.map((at) => `${at.name}: ${at.value}`).join(", ") }],
        formatPrice(precio * cantidad, product.currency),
        config.whatsapp
      );
  const relacionados = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const agregar = () => addItem({ product, variant, attributes: variant?.attributes ?? [], quantity: cantidad });
  const moverZoom = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setZoom(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`);
  };

  const ficha = [
    ["SKU", sku],
    ...product.attributes.map((a) => [a.name, a.value]),
    ...(product.weight != null ? [["Peso", `${product.weight} kg`]] : []),
    ...(product.dimensions
      ? [["Dimensiones", `${product.dimensions.width} × ${product.dimensions.height} × ${product.dimensions.depth} cm`]]
      : []),
  ];

  const pasos = ["Elige la cantidad y agrega al carrito", "Escríbenos por WhatsApp", "Coordinamos el pago y la entrega"];

  return (
    <Box sx={{ boxSizing: "border-box", width: "100%", maxWidth: 1280, mx: "auto", px: { xs: 2, md: 3 }, pt: 3, pb: { xs: 14, md: 8 } }}>
      <Breadcrumbs sx={{ mb: 2, fontSize: "0.875rem" }}>
        <Link component={RouterLink} to="/" color="inherit" underline="hover">Inicio</Link>
        <Link component={RouterLink} to="/productos" color="inherit" underline="hover">Catálogo</Link>
        <Typography sx={{ fontSize: "inherit" }}>{product.title}</Typography>
      </Breadcrumbs>

      <Box sx={{ ...panel, display: "grid", gap: 3, alignItems: "start", gridTemplateColumns: { xs: "minmax(0,1fr)", md: "repeat(2,minmax(0,1fr))", lg: "minmax(0,5fr) minmax(0,4fr) minmax(0,3fr)" } }}>
        {/* Galería: miniaturas a la izquierda en escritorio, abajo en móvil */}
        <Box sx={{ display: "flex", flexDirection: { xs: "column-reverse", sm: "row" }, gap: 1.5 }}>
          {fotos.length > 1 && (
            <Box sx={{ display: "flex", flexDirection: { xs: "row", sm: "column" }, gap: 1, overflow: "auto", maxHeight: 440, flexShrink: 0 }}>
              {fotos.map((f, i) => (
                <Box
                  component="button"
                  type="button"
                  key={f.src}
                  onClick={() => setImagen(i)}
                  onMouseEnter={() => setImagen(i)}
                  aria-label={`Ver foto ${i + 1}`}
                  sx={{ p: 0, width: 60, height: 60, flexShrink: 0, cursor: "pointer", overflow: "hidden", borderRadius: "8px", border: `2px solid ${i === imagen ? brandPalette.accent : brandPalette.border}` }}
                >
                  <Box component="img" src={f.src} alt="" sx={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </Box>
              ))}
            </Box>
          )}
          <Box
            onMouseMove={moverZoom}
            onMouseLeave={() => setZoom(null)}
            sx={{ flex: 1, minWidth: 0, alignSelf: { xs: "stretch", sm: "flex-start" }, aspectRatio: "1", overflow: "hidden", borderRadius: "8px", cursor: "zoom-in" }}
          >
            <Box
              component="img"
              src={fotos[imagen]?.src}
              alt={fotos[imagen]?.alt}
              sx={{ width: "100%", height: "100%", objectFit: "cover", transform: zoom ? "scale(2)" : "none", transformOrigin: zoom ?? "center" }}
            />
          </Box>
        </Box>

        {/* Información */}
        <Box>
          <Typography component="h1" sx={{ fontSize: "1.5rem", fontWeight: 700, lineHeight: 1.25, color: brandPalette.textPrimary, mb: 1 }}>
            {product.title}
          </Typography>
          <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 1, pb: 2, mb: 2, borderBottom: `1px solid ${brandPalette.border}`, color: brandPalette.textSecondary }}>
            <Typography variant="body2" sx={{ fontWeight: 700 }}>{product.rating}</Typography>
            <Rating value={product.rating} precision={0.1} readOnly size="small" />
            <Typography variant="body2">{product.reviews} reseñas | {product.salesCount} vendidos</Typography>
          </Box>

          <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: 1.5 }}>
            <Typography sx={{ fontSize: "2.25rem", fontWeight: 800, color: brandPalette.accentDark }}>
              {formatPrice(precio, product.currency)}
            </Typography>
            {enOferta && (
              <>
                <Typography sx={{ textDecoration: "line-through", color: brandPalette.textSecondary }}>
                  {formatPrice(precioBase, product.currency)}
                </Typography>
                <Typography sx={{ px: 1, borderRadius: "4px", bgcolor: "error.main", color: "#fff", fontWeight: 700, fontSize: "0.875rem" }}>
                  -{Math.round((1 - precio / precioBase) * 100)}%
                </Typography>
              </>
            )}
          </Box>
          {enOferta && (
            <Typography variant="body2" sx={{ fontWeight: 700, color: "error.main" }}>
              Ahorras {formatPrice(precioBase - precio, product.currency)}
            </Typography>
          )}

          {variants.length > 1 && (
            <Box sx={{ mt: 2 }}>
              <Typography variant="body2" sx={{ fontWeight: 700, mb: 1 }}>Opción: {opcion}</Typography>
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                {variants.map((v) => (
                  <Button
                    key={v.id}
                    variant="outlined"
                    aria-pressed={v.id === variantId}
                    onClick={() => {
                      setVariantId(v.id);
                      setCantidad(1);
                    }}
                    sx={{ textTransform: "none", color: brandPalette.textPrimary, borderWidth: 2, borderColor: v.id === variantId ? brandPalette.accent : brandPalette.border }}
                  >
                    {v.attributes.map((a) => a.value).join(", ")}
                  </Button>
                ))}
              </Box>
            </Box>
          )}

          <Typography sx={{ fontWeight: 700, mt: 3, mb: 1 }}>Acerca de este producto</Typography>
          <Typography sx={{ color: brandPalette.textSecondary, mb: 1 }}>{product.shortDescription}</Typography>
          <Box component="ul" sx={{ m: 0, pl: 2.5, color: brandPalette.textSecondary, lineHeight: 1.8 }}>
            {product.attributes.map((a) => (
              <li key={a.name}>{a.name}: {a.value}</li>
            ))}
          </Box>
        </Box>

        {/* Caja de compra */}
        <Box sx={{ ...panel, p: 2, position: { lg: "sticky" }, top: 96, display: "flex", flexDirection: "column", gap: 1.5, gridColumn: { md: "1 / -1", lg: "auto" } }}>
          <Typography sx={{ fontWeight: 700, color: agotado || stock <= 5 ? "error.main" : "success.main" }}>
            {agotado ? "Agotado" : stock <= 5 ? `¡Quedan solo ${stock}!` : `En stock (${stock})`}
          </Typography>
          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <Typography>Cantidad</Typography>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, border: `1px solid ${brandPalette.border}`, borderRadius: "999px" }}>
              <IconButton size="small" aria-label="Restar" disabled={cantidad <= 1} onClick={() => setCantidad(cantidad - 1)}>
                <Remove fontSize="small" />
              </IconButton>
              <Typography sx={{ minWidth: 24, textAlign: "center", fontWeight: 700 }}>{cantidad}</Typography>
              <IconButton size="small" aria-label="Sumar" disabled={cantidad >= stock} onClick={() => setCantidad(cantidad + 1)}>
                <Add fontSize="small" />
              </IconButton>
            </Box>
          </Box>
          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
            <Typography>Subtotal</Typography>
            <Typography sx={{ fontWeight: 800 }}>{formatPrice(precio * cantidad, product.currency)}</Typography>
          </Box>
          <Button variant="contained" startIcon={<ShoppingCart />} disabled={agotado} onClick={agregar} sx={botonCarrito}>
            Agregar al carrito
          </Button>
          <Button variant="contained" startIcon={<WhatsApp />} href={whatsappUrl} target="_blank" rel="noopener noreferrer" sx={botonWhatsapp}>
            Ir a WhatsApp
          </Button>

          <Box sx={{ borderTop: `1px solid ${brandPalette.border}`, pt: 1.5 }}>
            <Typography variant="body2" sx={{ fontWeight: 700, mb: 0.5 }}>Cómo comprar</Typography>
            <Box component="ol" sx={{ m: 0, pl: 2.5, fontSize: "0.875rem", color: brandPalette.textSecondary, lineHeight: 1.7 }}>
              {pasos.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </Box>
          </Box>
        </Box>
      </Box>

      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "minmax(0,1fr)", md: "repeat(2,minmax(0,1fr))" }, gap: 3, mt: 3 }}>
        <Box sx={panel}>
          <Typography component="h2" sx={titulo}>Descripción</Typography>
          <Typography sx={{ color: brandPalette.textSecondary, lineHeight: 1.7 }}>{product.longDescription}</Typography>
        </Box>
        <Box sx={panel}>
          <Typography component="h2" sx={titulo}>Ficha técnica</Typography>
          {ficha.map(([nombre, valor]) => (
            <Box key={nombre} sx={{ display: "flex", justifyContent: "space-between", gap: 2, py: 1.25, px: 1.5, "&:nth-of-type(even)": { bgcolor: brandPalette.accentLight } }}>
              <Typography sx={{ color: brandPalette.textSecondary }}>{nombre}</Typography>
              <Typography sx={{ fontWeight: 600, textAlign: "right" }}>{valor}</Typography>
            </Box>
          ))}
        </Box>
      </Box>

      {relacionados.length > 0 && (
        <Box sx={{ mt: 6 }}>
          <Typography component="h2" sx={titulo}>También te puede interesar</Typography>
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "repeat(2,minmax(0,1fr))", lg: "repeat(4,minmax(0,1fr))" }, gap: { xs: 1.5, lg: 3 } }}>
            {relacionados.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </Box>
        </Box>
      )}

      {/* Barra de compra fija en móvil */}
      <Box sx={{ display: { xs: "flex", md: "none" }, position: "fixed", left: 0, right: 0, bottom: 0, zIndex: 1100, gap: 1, p: 1.5, bgcolor: "#fff", borderTop: `1px solid ${brandPalette.border}` }}>
        <Button fullWidth variant="contained" disabled={agotado} onClick={agregar} sx={botonCarrito}>
          {agotado ? "Agotado" : "Agregar al carrito"}
        </Button>
        <Button fullWidth variant="contained" startIcon={<WhatsApp />} href={whatsappUrl} target="_blank" rel="noopener noreferrer" sx={botonWhatsapp}>
          Ir a WhatsApp
        </Button>
      </Box>
    </Box>
  );
};

// La key reinicia foto, variante y cantidad al cambiar de producto.
const ProductDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  return <Detalle key={id} id={id} />;
};

export default ProductDetailPage;