import {
  Box,
  Typography,
  Divider,
} from "@mui/material";
import { Email as EmailIcon, Phone as PhoneIcon, LocationOn as LocationOnIcon } from "@mui/icons-material";
import { Link } from "react-router-dom";
import { brandPalette } from "../../theme/palette";
import { useShop } from "../../context/ShopContext";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  // Identidad, enlaces y contacto administrados por la configuración de la tienda.
  const { config } = useShop();
  const { nombre, logo, logoAlt, contacto, enlacesFooter, empresaDesarrolladora } = config;

  const linkStyle = {
    color: "#D9CFC3" as const,
    textDecoration: "none" as const,
    fontSize: "0.875rem" as const,
  };

  const linkHover = { color: "#FFFFFF" as const };

  return (
    <Box
      sx={{
        backgroundColor: brandPalette.bgDark,
        color: brandPalette.textOnDark,
        width: "100%",
      }}
    >
      <Box
        id="contacto"
        sx={{
          maxWidth: 1280,
          mx: "auto",
          px: { xs: 2, md: 3 },
          pt: "32px",
          pb: "16px",
        }}
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "2fr 1fr 1fr" },
            gap: 4,
          }}
        >
          {/* Columna 1: Logo, nombre y descripción */}
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <Box
              component={Link}
              to="/"
              sx={{
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                gap: 1.5,
              }}
            >
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: "50%",
                  backgroundColor: brandPalette.surface,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <img
                  src={logo}
                  alt={logoAlt}
                  style={{
                    width: 24,
                    height: 24,
                    objectFit: "cover",
                  }}
                />
              </Box>
              <Typography
                variant="h6"
                component="div"
                sx={{
                  fontWeight: 700,
                  color: "#FFFFFF",
                  mb: 0,
                  lineHeight: 1.2,
                }}
              >
                {nombre}
              </Typography>
            </Box>
            <Typography
              variant="body2"
              sx={{
                color: "#D9CFC3",
                fontSize: "0.875rem",
                lineHeight: 1.5,
                maxWidth: 320,
                mb: 2,
              }}
            >
              Productos únicos hechos a mano. Calidad, estilo y diseño para
              cada momento de tu vida.
            </Typography>
          </Box>

          {/* Columna 2: Navegación */}
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <Typography
              variant="subtitle2"
              component="h3"
              sx={{
                fontWeight: 600,
                color: "#FFFFFF",
                mb: 1,
                textTransform: "uppercase",
                letterSpacing: "0.05em",
              }}
            >
              Navegación
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
              {enlacesFooter.filter((enlace) => enlace.visible !== false).map((enlace) => (
                <Box
                  key={enlace.label}
                  component={Link}
                  to={enlace.href}
                  sx={{
                    color: linkStyle.color,
                    textDecoration: linkStyle.textDecoration,
                    fontSize: linkStyle.fontSize,
                    "&:hover": linkHover,
                  }}
                >
                  {enlace.label}
                </Box>
              ))}
            </Box>
          </Box>

          {/* Columna 3: Contacto */}
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <Typography
              variant="subtitle2"
              component="h3"
              sx={{
                fontWeight: 600,
                color: "#FFFFFF",
                mb: 1,
                textTransform: "uppercase",
                letterSpacing: "0.05em",
              }}
            >
              Contacto
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
              {contacto.telefono && (
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <PhoneIcon sx={{ fontSize: 18, color: brandPalette.accent }} />
                  <Box
                    component="a"
                    href={`tel:${contacto.telefono}`}
                    sx={{
                      color: linkStyle.color,
                      textDecoration: linkStyle.textDecoration,
                      fontSize: linkStyle.fontSize,
                      "&:hover": linkHover,
                    }}
                  >
                    {contacto.telefono}
                  </Box>
                </Box>
              )}
              {contacto.email && (
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <EmailIcon sx={{ fontSize: 18, color: brandPalette.accent }} />
                  <Box
                    component="a"
                    href={`mailto:${contacto.email}`}
                    sx={{
                      color: linkStyle.color,
                      textDecoration: linkStyle.textDecoration,
                      fontSize: linkStyle.fontSize,
                      "&:hover": linkHover,
                    }}
                  >
                    {contacto.email}
                  </Box>
                </Box>
              )}
              {contacto.direccion && (
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <LocationOnIcon sx={{ fontSize: 18, color: brandPalette.accent }} />
                  <Typography
                    sx={{
                      color: "#D9CFC3",
                      fontSize: "0.875rem",
                    }}
                  >
                    {contacto.direccion}
                  </Typography>
                </Box>
              )}
            </Box>
          </Box>
        </Box>

        {/* Línea divisoria y fila inferior */}
        <Divider sx={{ mt: "20px", mb: "16px", borderColor: "rgba(255,255,255,0.12)" }} />
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "2fr 1fr 1fr" },
            gap: 4,
            alignItems: "center",
          }}
        >
          <Typography
            variant="caption"
            sx={{
              color: "rgba(255,255,255,0.6)",
              fontSize: "0.75rem",
            }}
          >
            © {currentYear} {empresaDesarrolladora} | Todos los derechos reservados
          </Typography>
          <Box />
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              gap: { xs: 1, md: "24px" },
              alignItems: { xs: "start", md: "center" },
            }}
          >
            <Box
              component={Link}
              to="/terminos"
              sx={{
                color: linkStyle.color,
                textDecoration: linkStyle.textDecoration,
                fontSize: linkStyle.fontSize,
                "&:hover": linkHover,
              }}
            >
              Términos
            </Box>
            <Box
              component={Link}
              to="/privacidad"
              sx={{
                color: linkStyle.color,
                textDecoration: linkStyle.textDecoration,
                fontSize: linkStyle.fontSize,
                "&:hover": linkHover,
              }}
            >
              Privacidad
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default Footer;
