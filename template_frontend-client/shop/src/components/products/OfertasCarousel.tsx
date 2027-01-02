import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Box, IconButton, Typography, useMediaQuery } from "@mui/material";
import { KeyboardArrowLeft, KeyboardArrowRight } from "@mui/icons-material";
import { useCart } from "../../context/CartContext";
import { useShop } from "../../context/ShopContext";
import { getPrecioVigente } from "../../utils/price";
import { formatPrice } from "../../utils/formatPrice";
import { brandPalette } from "../../theme/palette";
import type { Currency, Product } from "../../types";

/** Lado máximo de la foto (las fotos del catálogo son cuadradas). */
const LADO_IMAGEN = 400;

const descuento = (p: Product) =>
  p.price > 0
    ? Math.round(((p.price - getPrecioVigente(p)) / p.price) * 100)
    : 0;

interface SlideProps {
  product: Product;
  currency: Currency;
  active: boolean;
  animar: boolean;
}

function Slide({ product, currency, active, animar }: SlideProps) {
  const d = descuento(product);

  return (
    <Box
      component={Link}
      to={`/producto/${product.id}`}
      aria-label={`${product.title}, ${d}% de descuento`}
      aria-hidden={!active}
      sx={{
        // Todos los slides comparten la misma celda
        gridArea: "1 / 1",
        minWidth: 0,
        textDecoration: "none",
        color: brandPalette.textPrimary,
        opacity: active ? 1 : 0,
        visibility: active ? "visible" : "hidden",
        transition: animar ? "opacity 400ms ease, visibility 400ms" : "none",
        "&:focus-visible": {
          outline: `3px solid ${brandPalette.accent}`,
          outlineOffset: "-3px",
        },
      }}
    >
      <Box
        sx={{
          maxWidth: 1280,
          height: "100%",
          mx: "auto",
          px: { xs: 2, md: 3 },
          py: 3,
          display: "flex",
          flexDirection: { xs: "column-reverse", md: "row" },
          alignItems: "center",
          justifyContent: "space-between",
          gap: { xs: 2, md: 6 },
        }}
      >
        <Box
          sx={{
            width: { xs: "100%", md: "auto" },
            flex: { md: 1 },
            minWidth: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: 2,
            pb: { md: 8 },
          }}
        >
          <Typography
            sx={{ fontSize: 15, fontWeight: 600, color: brandPalette.accent }}
          >
            Oferta, {d}% de descuento
          </Typography>
          <Typography
            component="h2"
            sx={{
              fontSize: { xs: 28, md: 40, lg: 52 },
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
            }}
          >
            {product.title}
          </Typography>
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "baseline",
              columnGap: 1.5,
            }}
          >
            <Typography
              sx={{ fontSize: { xs: 26, md: 34 }, fontWeight: 700 }}
            >
              {formatPrice(getPrecioVigente(product), currency)}
            </Typography>
            <Typography
              component="del"
              sx={{
                fontSize: { xs: 16, md: 20 },
                color: brandPalette.textSecondary,
              }}
            >
              {formatPrice(product.price, currency)}
            </Typography>
          </Box>
        </Box>

        <Box
          component="img"
          src={product.image}
          alt={product.title}
          sx={{
            width: { xs: "100%", md: LADO_IMAGEN },
            maxWidth: LADO_IMAGEN,
            aspectRatio: "1 / 1",
            flexShrink: 0,
            objectFit: "contain",
            borderRadius: "12px",
          }}
        />
      </Box>
    </Box>
  );
}

const estiloFlecha = {
  pointerEvents: "auto",
  width: 40,
  height: 40,
  bgcolor: "#fff",
  border: `1px solid ${brandPalette.border}`,
  color: brandPalette.textPrimary,
  "&:hover": { bgcolor: "#fff" },
  "&:focus-visible": { outline: `3px solid ${brandPalette.accent}` },
} as const;

export default function OfertasCarousel() {
  const { state } = useCart();
  const { products } = useShop();
  const currency = state.currency;
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  // Solo promociones vigentes, por mayor descuento, máximo 5.
  // No depende de los filtros del catálogo.
  const ofertas = products
    .filter((p) => getPrecioVigente(p) < p.price)
    .sort((a, b) => descuento(b) - descuento(a))
    .slice(0, 5);
  const total = ofertas.length;

  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [touchX, setTouchX] = useState<number | null>(null);

  const avanzar = useCallback(() => setIndex((i) => (i + 1) % total), [total]);
  const retroceder = () => setIndex((i) => (i - 1 + total) % total);

  useEffect(() => {
    if (total < 2 || reducedMotion || paused) return;
    const temporizador = setInterval(avanzar, 6000);
    return () => clearInterval(temporizador);
  }, [total, reducedMotion, paused, avanzar, index]);

  if (total === 0) return null;

  return (
    <Box
      component="section"
      aria-label="Carrusel de ofertas"
      sx={{
        position: "relative",
        width: "100%",
        overflow: "hidden",
        backgroundColor: "#F1E9DD",
      }}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => {
        setPaused(true);
        setTouchX(e.touches[0].clientX);
      }}
      onTouchEnd={(e) => {
        if (touchX !== null && total > 1) {
          const diff = touchX - e.changedTouches[0].clientX;
          if (diff > 40) avanzar();
          else if (diff < -40) retroceder();
        }
        setTouchX(null);
        setPaused(false);
      }}
    >
      <Box sx={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr)" }}>
        {ofertas.map((p, i) => (
          <Slide
            key={p.id}
            product={p}
            currency={currency}
            active={i === index}
            animar={!reducedMotion}
          />
        ))}
      </Box>

      {total > 1 && (
        <Box
          sx={{
            position: { md: "absolute" },
            bottom: { md: 32 },
            left: 0,
            right: 0,
            pointerEvents: "none",
          }}
        >
          <Box
            sx={{
              maxWidth: 1280,
              mx: "auto",
              px: { xs: 2, md: 3 },
              pb: { xs: 2, md: 0 },
              display: "flex",
              alignItems: "center",
              gap: { xs: 1, md: 1.5 },
            }}
          >
            <IconButton
              aria-label="Oferta anterior"
              onClick={retroceder}
              sx={estiloFlecha}
            >
              <KeyboardArrowLeft />
            </IconButton>
            <IconButton
              aria-label="Oferta siguiente"
              onClick={avanzar}
              sx={estiloFlecha}
            >
              <KeyboardArrowRight />
            </IconButton>
            <Box sx={{ display: "flex", gap: 1, ml: 1 }}>
              {ofertas.map((p, j) => (
                <Box
                  key={p.id}
                  component="button"
                  type="button"
                  aria-label={`Oferta ${j + 1} de ${total}`}
                  aria-current={j === index}
                  onClick={() => setIndex(j)}
                  sx={{
                    pointerEvents: "auto",
                    width: 28,
                    height: 2,
                    p: 0,
                    border: "none",
                    cursor: "pointer",
                    backgroundColor:
                      j === index
                        ? brandPalette.textPrimary
                        : "rgba(0,0,0,0.18)",
                    // Zona de clic más alta que la línea
                    position: "relative",
                    "&::after": {
                      content: '""',
                      position: "absolute",
                      inset: "-10px 0",
                    },
                  }}
                />
              ))}
            </Box>
          </Box>
        </Box>
      )}
    </Box>
  );
}