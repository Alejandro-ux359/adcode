import { useEffect, useState } from "react";
import { Box, Typography, CircularProgress, Alert } from "@mui/material";
import { brandPalette } from "../theme/palette";
import MarkdownRenderer from "../components/legal/MarkdownRenderer";

/**
 * Página de Política de privacidad.
 * Lee el texto completo desde /doc/Politica_privacidad.txt sin copiarlo
 * dentro del código. Muestra estado de carga y error si el archivo no
 * se encuentra (incluida la detección de un fallback a index.html del SPA).
 */
const PrivacidadPage = () => {
  const [text, setText] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const fetchText = async () => {
      try {
        const res = await fetch("/doc/Politica_privacidad.txt");
        if (!res.ok) {
          throw new Error(`No se pudo cargar el documento (${res.status})`);
        }
        const content = await res.text();

        // Detectar fallback del SPA (servidor devuelve index.html en lugar del archivo)
        const trimmed = content.trimStart();
        if (
          trimmed.startsWith("<!DOCTYPE") ||
          trimmed.startsWith("<html") ||
          trimmed.startsWith("<!doctype")
        ) {
          throw new Error(
            "El servidor devolvió index.html en lugar del documento solicitado. Verifica que /doc/Politica_privacidad.txt exista en public/."
          );
        }

        if (!cancelled) {
          setText(content);
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Error al cargar el documento.");
          setText(null);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchText();
    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) {
    return (
      <Box
        component="main"
        sx={{
          minHeight: "60vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: brandPalette.bg,
        }}
      >
        <CircularProgress size={40} />
        <Typography
          sx={{ mt: 2, color: brandPalette.textSecondary }}
        >
          Cargando política de privacidad…
        </Typography>
      </Box>
    );
  }

  if (error || !text) {
    return (
      <Box
        component="main"
        sx={{
          minHeight: "60vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          p: 3,
          textAlign: "center",
          backgroundColor: brandPalette.bg,
        }}
      >
        <Alert severity="error" sx={{ maxWidth: 480, mx: "auto" }}>
          {error ?? "El documento no está disponible."}
        </Alert>
      </Box>
    );
  }

  return (
    <Box component="main" sx={{ maxWidth: 1080, mx: "auto", px: { xs: 2, md: 3 }, py: { xs: 3, md: 6 }, backgroundColor: brandPalette.bg }}>
      <Box
        component="article"
        sx={{
          backgroundColor: brandPalette.surface,
          p: { xs: 2, md: 3 },
          borderRadius: 2,
          border: `1px solid ${brandPalette.border}`,
        }}
      >
        <Typography
          component="h1"
          variant="h2"
          sx={{ fontWeight: 700, mb: 3, color: brandPalette.textPrimary }}
        >
          Política de privacidad
        </Typography>
        <MarkdownRenderer markdown={text} />
      </Box>
    </Box>
  );
};

export default PrivacidadPage;
