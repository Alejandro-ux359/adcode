import { Box, Button, CircularProgress, Typography } from "@mui/material";
import { brandPalette } from "../../theme/palette";

/**
 * Estados de datos consistentes para toda la aplicación:
 * cargando, error de conexión/respuesta, configuración incompleta y sin
 * resultados. Los estilos respetan la paleta y el lenguaje visual actuales
 * (variables CSS de la tienda).
 */

export function LoadingState({ message = "Cargando…" }: { message?: string }) {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 2,
        py: 10,
        px: 2,
      }}
      role="status"
      aria-live="polite"
    >
      <CircularProgress size={32} sx={{ color: brandPalette.accent }} />
      <Typography sx={{ color: brandPalette.textSecondary, fontSize: "0.95rem" }}>
        {message}
      </Typography>
    </Box>
  );
}

export function ErrorState({
  message = "No pudimos cargar la información de la tienda.",
  detail,
  onRetry,
}: {
  message?: string;
  detail?: string;
  onRetry?: () => void;
}) {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 2,
        py: 10,
        px: 2,
        textAlign: "center",
      }}
      role="alert"
    >
      <Typography variant="h3" sx={{ color: brandPalette.textPrimary, fontWeight: 700 }}>
        Algo salió mal
      </Typography>
      <Typography sx={{ color: brandPalette.textSecondary, fontSize: "0.95rem", maxWidth: 480 }}>
        {message}
      </Typography>
      {detail && (
        <Typography
          sx={{
            color: brandPalette.textMuted,
            fontSize: "0.8rem",
            maxWidth: 560,
            wordBreak: "break-word",
          }}
        >
          {detail}
        </Typography>
      )}
      {onRetry && (
        <Button
          onClick={onRetry}
          variant="contained"
          sx={{
            bgcolor: brandPalette.accent,
            color: "#fff",
            fontWeight: 600,
            textTransform: "none",
            borderRadius: "8px",
            px: 3,
            py: 1,
            "&:hover": { bgcolor: brandPalette.accentDark },
          }}
        >
          Reintentar
        </Button>
      )}
    </Box>
  );
}

export function EmptyState({
  message = "No hay productos para mostrar.",
  action,
}: {
  message?: string;
  action?: React.ReactNode;
}) {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 2,
        py: 10,
        px: 2,
        textAlign: "center",
      }}
    >
      <Typography sx={{ color: brandPalette.textSecondary, fontSize: "0.95rem" }}>
        {message}
      </Typography>
      {action}
    </Box>
  );
}