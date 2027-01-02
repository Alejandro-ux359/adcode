import { Component, type ErrorInfo, type ReactNode } from "react";
import { Box, Button, Typography } from "@mui/material";
import { brandPalette } from "../../theme/palette";

/**
 * Límite de error global de la aplicación.
 *
 * Protege las rutas principales: un error de renderizado en cualquier parte
 * del árbol envuelto se captura y se sustituye por una interfaz de error
 * coherente con el diseño actual, con opciones para reintentar (restablecer
 * el subtree) o volver al inicio.
 *
 * Seguridad: al usuario nunca se le muestra información técnica sensible
 * (stack, mensajes internos). El error completo se registra en consola, por
 * lo que los fallos NO se ocultan durante el desarrollo.
 */
interface ErrorBoundaryProps {
  children: ReactNode;
  /** Mensaje opcional para el usuario (sin información técnica). */
  message?: string;
  /**
   * Señal de reinicio: al cambiar su valor, el límite olvida un error
   * anterior (p. ej. la ruta actual). El subtree NO se remonta; solo se
   * restablece el estado de error, evitando ciclos de renderizado.
   */
  resetSignal?: string | number;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    // Trazabilidad completa para el equipo de desarrollo; el usuario solo
    // ve el mensaje genérico de abajo.
    console.error("[ErrorBoundary] Error de renderizado:", error, info.componentStack);
  }

  componentDidUpdate(prevProps: ErrorBoundaryProps): void {
    // Si el usuario navega a otra ruta, el error que bloqueaba la app deja
    // de aplicar: se restablece el límite para permitir la recuperación.
    if (prevProps.resetSignal !== this.props.resetSignal && this.state.hasError) {
      this.setState({ hasError: false });
    }
  }

  private handleRetry = () => {
    this.setState({ hasError: false });
  };

  private handleHome = () => {
    window.location.assign("/");
  };

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 2,
            minHeight: "60dvh",
            px: 2,
            textAlign: "center",
            backgroundColor: brandPalette.bg,
          }}
          role="alert"
        >
          <Typography
            variant="h3"
            sx={{ color: brandPalette.textPrimary, fontWeight: 700 }}
          >
            Algo salió mal
          </Typography>
          <Typography
            sx={{
              color: brandPalette.textSecondary,
              fontSize: "0.95rem",
              maxWidth: 480,
            }}
          >
            {this.props.message ??
              "Ocurrió un error inesperado. Puedes reintentar o volver al inicio."}
          </Typography>
          <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", justifyContent: "center" }}>
            <Button
              onClick={this.handleRetry}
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
            <Button
              onClick={this.handleHome}
              variant="outlined"
              sx={{
                color: brandPalette.accent,
                borderColor: brandPalette.accent,
                fontWeight: 600,
                textTransform: "none",
                borderRadius: "8px",
                px: 3,
                py: 1,
              }}
            >
              Ir al inicio
            </Button>
          </Box>
        </Box>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;