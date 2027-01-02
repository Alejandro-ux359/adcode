import { Box, Typography } from "@mui/material";
import { useShop } from "../../context/ShopContext";
import { brandPalette } from "../../theme/palette";

const Hero = () => {
  // Textos e imagen del hero administrados por la configuración de la tienda.
  const { config } = useShop();
  const { titulo, subtitulo, imagen, imagenAlt, destacado } = config.hero;
  const hasImage = Boolean(imagen);

  return (
    <Box sx={{ bgcolor: "#F1E9DD" }}>
      <Box sx={{ maxWidth: 1280, mx: "auto", px: { xs: 2, md: 3 } }}>
        <Box
          sx={{
            display: { xs: "flex", lg: "grid" },
            flexDirection: { xs: "column", lg: "row" },
            gridTemplateColumns: { lg: "5fr 7fr" },
            gap: { xs: 4, lg: 6 },
            py: { xs: 4, lg: 6 },
            alignItems: { lg: "center" },
          }}
        >
          {/* Texto (izquierda en desktop, debajo en móvil) */}
          <Box
            sx={{
              order: { xs: 2, lg: 1 },
              display: "flex",
              flexDirection: "column",
              justifyContent: { lg: "center" },
              gap: 2,
              textAlign: { xs: "center", lg: "left" },
              ...(!hasImage && { width: "100%" }),
            }}
          >
            {destacado && (
              <Typography
                variant="overline"
                sx={{
                  color: brandPalette.accent,
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                }}
              >
                {destacado}
              </Typography>
            )}
            <Typography
              variant="h1"
              component="h1"
              sx={{
                fontSize: { xs: "2rem", lg: "3rem" },
                fontWeight: 700,
                lineHeight: 1.1,
                color: brandPalette.textPrimary,
              }}
            >
              {titulo}
            </Typography>
            <Typography
              variant="body1"
              sx={{
                fontSize: { xs: "0.875rem", lg: "1.125rem" },
                maxWidth: { xs: "100%", lg: 420 },
                color: brandPalette.textSecondary,
                lineHeight: 1.6,
                mx: { xs: "auto", lg: 0 },
              }}
            >
              {subtitulo}
            </Typography>
          </Box>

          {/* Imagen (derecha en desktop, arriba en móvil) */}
          {hasImage && (
            <Box
              sx={{
                order: { xs: 1, lg: 2 },
                width: { xs: "100%", lg: "100%" },
                height: { xs: 260, lg: 440 },
                overflow: "hidden",
                borderRadius: "16px",
              }}
            >
              <img
                src={imagen}
                alt={imagenAlt}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "center",
                }}
              />
            </Box>
          )}
        </Box>
      </Box>
    </Box>
  );
};

export default Hero;
