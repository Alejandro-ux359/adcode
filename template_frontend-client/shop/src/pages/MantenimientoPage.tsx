import { Box, Typography } from "@mui/material";
import { Build } from "@mui/icons-material";
import { brandPalette } from "../theme/palette";

/**
 * Pantalla de mantenimiento.
 * Oculta del menú público: solo se muestra cuando el modo
 * mantenimiento está activo (ver src/lib/mantenimiento.ts).
 */
const MantenimientoPage = () => {
  return (
    <Box
      component="main"
      sx={{
        minHeight: "100dvh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        bgcolor: brandPalette.bg,
        color: brandPalette.textPrimary,
        px: { xs: 2, md: 4 },
      }}
    >
      <Box
        sx={{
          display: "grid",
          placeItems: "center",
          flexShrink: 0,
          width: 72,
          height: 72,
          mb: 3,
          borderRadius: "50%",
          bgcolor: brandPalette.accent,
          color: "#fff",
        }}
      >
        <Build />
      </Box>
      <Typography
        component="h1"
        sx={{
          fontSize: { xs: "1.75rem", md: "2.5rem" },
          fontWeight: 700,
          mb: 2,
          letterSpacing: "-0.5px",
        }}
      >
        Estamos en mantenimiento
      </Typography>
      <Typography
        sx={{
          fontSize: "1.125rem",
          color: brandPalette.textSecondary,
          maxWidth: 420,
          mx: "auto",
          mb: 6,
          lineHeight: 1.5,
        }}
      >
        La tienda está temporalmente fuera de línea para mejoras. Vuelve
        pronto o contáctanos por WhatsApp.
      </Typography>
    </Box>
  );
};

export default MantenimientoPage;
