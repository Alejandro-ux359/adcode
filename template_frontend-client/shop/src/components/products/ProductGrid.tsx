import { memo } from "react";
import { Box, Typography } from "@mui/material";
import { LocalOffer as LocalOfferIcon } from "@mui/icons-material";
import type { Product } from "../../types";
import ProductCard from "./ProductCard";
import { useShop } from "../../context/ShopContext";
import { brandPalette } from "../../theme/palette";

const ProductGrid = memo(() => {
  const { products } = useShop();
  const featured = products.filter((p: Product) => p.isFeatured).slice(0, 8);

  return (
    <Box sx={{ my: 2 }}>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 3 }}>
        <LocalOfferIcon sx={{ color: brandPalette.accent, fontSize: 1.5 }} />
        <Typography variant="h6" sx={{ fontWeight: 700, color: brandPalette.textPrimary }}>
          Productos Destacados
        </Typography>
      </Box>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "24px" }}>
        {featured.map((product: Product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </Box>
  );
});

ProductGrid.displayName = "ProductGrid";
export default ProductGrid;
