import { Box, Typography, Button } from "@mui/material";
import { useMemo } from "react";
import { Link } from "react-router-dom";
import Hero from "../components/layout/Hero";
import ProductCard from "../components/products/ProductCard";
import { products } from "../data/product";
import { getPrecioVigente } from "../utils/price";
import { brandPalette } from "../theme";

const HomePage = () => {
  const masVendidos = useMemo(
    () =>
      products
        .filter((p) => (p.salesCount ?? 0) > 0)
        .sort((a, b) => (b.salesCount ?? 0) - (a.salesCount ?? 0))
        .slice(0, 3),
    [],
  );

  const idsMasVendidos = new Set(masVendidos.map((p) => p.id));

  const enPromocion = useMemo(
    () =>
      products
        .filter((p) => {
          const precio = getPrecioVigente(p);
          const esPromo =
            p.salePrice != null &&
            p.salePrice < p.price &&
            precio === p.salePrice;
          return esPromo && !idsMasVendidos.has(p.id);
        })
        .slice(0, 3),
    [],
  );

  // Si una sección está vacía, la otra muestra hasta 6.
  const seccionMasVendidos = masVendidos.length > 0 ? masVendidos : [];
  const seccionPromocion =
    enPromocion.length > 0
      ? enPromocion
      : masVendidos.length === 0
        ? products.filter((p) => (p.salesCount ?? 0) > 0).slice(0, 6)
        : [];

  const hayAlgunaSeccion =
    seccionMasVendidos.length > 0 || seccionPromocion.length > 0;

  const renderSeccion = ({
    titulo,
    items,
    filtro,
    mt = 4,
    mb = 4,
  }: {
    titulo: string;
    items: typeof products;
    filtro: string;
    mt?: number | object;
    mb?: number | object;
  }) => {
    if (items.length === 0) return null;
    return (
      <Box key={titulo} sx={{ mt, mb }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            mb: 3,
          }}
        >
          <Typography
            variant="h4"
            component="h2"
            sx={{
              fontWeight: 700,
              color: brandPalette.textPrimary,
              mb: 0,
            }}
          >
            {titulo}
          </Typography>
          <Link
            to={`/productos?filtro=${filtro}`}
            style={{
              textDecoration: "none",
              color: brandPalette.accent,
              fontWeight: 600,
              fontSize: "0.9rem",
            }}
          >
            Ver todo
          </Link>
        </Box>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "repeat(2, 1fr)",
              sm: "repeat(2, 1fr)",
              md: "repeat(2, 1fr)",
              lg: "repeat(3, 1fr)",
            },
            gap: { xs: 1.5, sm: 1.5, md: 1.5, lg: 4 },
          }}
        >
          {items.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </Box>
      </Box>
    );
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100%" }}>
      <Hero />

      {/* Contenedor común para todas las secciones del cuerpo */}
      <Box sx={{ flex: 1, maxWidth: 1280, mx: "auto", px: { xs: 2, md: 3 } }}>

        {renderSeccion({
          titulo: "Más vendidos",
          items: seccionMasVendidos,
          filtro: "mas-vendidos",
          mt: { xs: 5, md: 10 },
          mb: { xs: 5, md: 10 },
        })}

        {renderSeccion({
          titulo: "En promoción",
          items: seccionPromocion,
          filtro: "promo",
          mt: { xs: 5, md: 10 },
          mb: { xs: 5, md: 10 },
        })}

        {!hayAlgunaSeccion && (
          <Box sx={{ my: 4, textAlign: "center" }}>
            <Button
              component={Link}
              to="/productos"
              variant="contained"
              sx={{
                bgcolor: brandPalette.accent,
                color: "#fff",
                fontWeight: 600,
                textTransform: "none",
                borderRadius: "8px",
                px: 3,
                py: 1,
                "&:hover": { bgcolor: brandPalette.accent },
              }}
            >
              Ir al catálogo
            </Button>
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default HomePage;
