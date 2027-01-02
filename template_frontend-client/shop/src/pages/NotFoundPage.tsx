import { Box, Button, Typography } from "@mui/material";
import { ErrorOutlined } from "@mui/icons-material";
import { brandPalette } from "../theme/palette";
import { Link as RouterLink } from "react-router-dom";

/**
 * Página 404 - Ruta no encontrada.
 * Oculta header y footer, igual que la página de mantenimiento.
 */
const NotFoundPage = () => {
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
        <ErrorOutlined />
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
        Página no encontrada
      </Typography>
      <Typography
        sx={{
          fontSize: "1.125rem",
          color: brandPalette.textSecondary,
          maxWidth: 420,
          mx: "auto",
          mb: { xs: 4, md: 6 },
          lineHeight: 1.5,
        }}
      >
        La dirección que buscas no existe. Verifica la URL o vuelve al inicio.
      </Typography>
      <Button
        component={RouterLink}
        to="/"
        variant="contained"
        startIcon={<ErrorOutlined fontSize="small" />}
        sx={{
          bgcolor: brandPalette.accent,
          color: "#fff",
          fontWeight: 600,
          textTransform: "none",
          borderRadius: 8,
          px: 4,
          py: 1.25,
          "&:hover": { bgcolor: brandPalette.accentDark },
        }}
      >
        Volver al inicio
      </Button>
    </Box>
  );
};

export default NotFoundPage;
