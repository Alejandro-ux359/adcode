import * as React from "react";
import {
  Box,
  Typography,
  IconButton,
} from "@mui/material";
import { ShoppingCart as ShoppingCartIcon } from "@mui/icons-material";
import { useCart } from "../../context/CartContext";
import type { Product } from "../../types";
import { getPrecioVigente } from "../../utils/price";
import { formatPrice } from "../../utils/formatPrice";
import { brandPalette } from "../../theme/palette";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { addItem } = useCart();

  const precioVigente = getPrecioVigente(product);
  const tienePromo =
    product.salePrice != null &&
    product.salePrice < product.price;
  const descuento = tienePromo
    ? Math.round(((product.price! - precioVigente) / product.price!) * 100)
    : 0;

  const salesCount = product.salesCount ?? 0;
  const rating = product.rating ?? 0;
  const tieneRating = rating && rating > 0;

  const [added, setAdded] = React.useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({ product, quantity: 1 });
    setAdded(true);
    setTimeout(() => setAdded(false), 1000);
  };

  const ratingText = tieneRating ? `★ ${rating.toFixed(1)}` : "";
  const ventasText = salesCount > 0 ? `${salesCount} vendidos` : "";
  const separator = tieneRating && salesCount > 0 ? " · " : "";

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        backgroundColor: "#FFFFFF",
        border: `1px solid ${brandPalette.border}`,
        borderRadius: "12px",
        overflow: "hidden",
        transition: "box-shadow 0.2s ease",
        "&:hover": {
          boxShadow: "0 8px 24px rgba(28,22,18,0.10)",
        },
      }}
    >
      {/* Imagen: ancho completo, pegada arriba y laterales, sin radio propio */}
      <Box
        component="a"
        href={`/producto/${product.id}`}
        sx={{
          display: "block",
          position: "relative",
          width: "100%",
          height: 240,
          overflow: "hidden",
          backgroundColor: brandPalette.surfaceHover,
          textDecoration: "none",
          color: "inherit",
          "&:hover": { textDecoration: "none", color: "inherit" },
        }}
      >
        <img
          src={product.image}
          alt={product.title}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
            transition: "transform 0.3s ease",
          }}
        />
        {tienePromo && (
          <Box
            sx={{
              position: "absolute",
              top: 6,
              left: 6,
              zIndex: 2,
              backgroundColor: brandPalette.accent,
              color: "#fff",
              fontSize: "0.65rem",
              fontWeight: 700,
              textTransform: "uppercase",
              borderRadius: 4,
              px: 0.75,
              py: 0.25,
            }}
          >
            -{descuento}%
          </Box>
        )}
        {added && (
          <Box
            sx={{
              position: "absolute",
              top: 6,
              right: 6,
              zIndex: 3,
              backgroundColor: brandPalette.accent,
              color: "#fff",
              borderRadius: "50%",
              width: 24,
              height: 24,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "0.7rem",
              fontWeight: 700,
            }}
          >
            ✓
          </Box>
        )}
      </Box>
      <Box
        sx={{
          p: 1.5,
          display: "flex",
          flexDirection: "column",
          gap: 0.75,
          flex: 1,
        }}
      >
        <Box component="a" href={`/producto/${product.id}`} sx={{ textDecoration: "none", color: "inherit", display: "block" }}>
          <Typography
            sx={{
              fontSize: "0.875rem",
              fontWeight: 400,
              color: brandPalette.textPrimary,
              overflow: "hidden",
              whiteSpace: "nowrap",
              textOverflow: "ellipsis",
              lineHeight: 1.2,
            }}
          >
            {product.title}
          </Typography>
        </Box>
        {product.shortDescription && (
          <Typography
            sx={{
              fontSize: "0.8125rem",
              color: brandPalette.textSecondary,
              lineHeight: 1.4,
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {product.shortDescription}
          </Typography>
        )}
        {(tieneRating || salesCount > 0) && (
          <Typography
            sx={{
              fontSize: "0.75rem",
              color: brandPalette.textSecondary,
              lineHeight: 1.2,
            }}
          >
            {ratingText}{separator}{ventasText}
          </Typography>
        )}
        <Box sx={{ mt: "auto", display: "flex", alignItems: "center", gap: 1, flexWrap: "nowrap" }}>
          {tienePromo && (
            <Typography
              sx={{
                fontSize: "0.65rem",
                color: brandPalette.textMuted,
                textDecoration: "lineThrough",
                whiteSpace: "nowrap",
              }}
            >
              {formatPrice(product.price, product.currency)}
            </Typography>
          )}
          <Typography
            sx={{
              fontSize: "1.25rem",
              fontWeight: 700,
              color: tienePromo ? brandPalette.accent : brandPalette.textPrimary,
              whiteSpace: "nowrap",
            }}
          >
            {formatPrice(precioVigente, product.currency)}
          </Typography>
          <IconButton
            onClick={handleAddToCart}
            sx={{
              width: 36,
              height: 36,
              minWidth: 36,
              borderRadius: "8px",
              border: `1px solid ${brandPalette.accent}`,
              backgroundColor: "transparent",
              color: brandPalette.accent,
              p: 0,
              ml: "auto",
              "&:hover": { backgroundColor: brandPalette.accent, color: "#fff" },
            }}
          >
            <ShoppingCartIcon sx={{ width: 18, height: 18 }} />
          </IconButton>
        </Box>
      </Box>
    </Box>
  );
};

export default ProductCard;
