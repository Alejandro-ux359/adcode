import * as React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Badge,
  IconButton,
  Divider,
  Menu,
  MenuItem,
} from "@mui/material";
import {
  ShoppingCart as ShoppingCartIcon,
  Menu as MenuIcon,
  Search as SearchIcon,
} from "@mui/icons-material";
import { useCart } from "../../context/CartContext";
import { useShop } from "../../context/ShopContext";
import { Link, useLocation } from "react-router-dom";
import { brandPalette } from "../../theme/palette";
import { SearchDialog } from "../common/SearchDialog";

const Navbar = () => {
  const { toggleDrawer, itemCount } = useCart();
  const { config } = useShop();
  const location = useLocation();
  const [mobileAnchorEl, setMobileAnchorEl] = React.useState<null | HTMLElement>(null);
  const [searchOpen, setSearchOpen] = React.useState(false);

  // Menú administrado por la configuración de la tienda (CMS):
  // label, destino, visibilidad y orden.
  const enlaces = config.navegacion.filter((item) => item.visible !== false);
  const esActivo = (href: string) => location.pathname === href;

  const handleMobileMenu = (event: React.MouseEvent<HTMLElement>) => {
    setMobileAnchorEl(event.currentTarget);
  };
  const handleMobileClose = () => {
    setMobileAnchorEl(null);
  };

  // Atajo global: Ctrl+K abre el buscador.
  React.useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, []);

  const linkStyle = (active: boolean) => ({
    color: active ? brandPalette.accent : brandPalette.textSecondary,
    textDecoration: "none",
    fontWeight: 600,
    fontSize: "0.95rem",
  } as React.CSSProperties);

  const button40 = {
    height: 40,
    width: 40,
    minWidth: 40,
    borderRadius: 8,
    p: 0,
  } as React.CSSProperties;

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          zIndex: 1200,
          borderBottom: `1px solid ${brandPalette.border}`,
          backgroundColor: brandPalette.surface,
          width: "100%",
        }}
      >
        <Toolbar disableGutters sx={{ minHeight: 72 }}>
          {/* Escritorio (lg+): grid 1fr auto 1fr, una sola fila */}
          <Box
            sx={{
              width: "100%",
              maxWidth: 1280,
              mx: "auto",
              px: { xs: 2, md: 3 },
              display: { xs: "none", lg: "grid" },
              gridTemplateColumns: "1fr auto 1fr",
              alignItems: "center",
            }}
          >
            {/* Columna 1: logo + nombre (izquierda) */}
            <Box sx={{ justifySelf: "start" }}>
              <Link
                to="/"
                style={{
                  textDecoration: "none",
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                }}
              >
                <img
                  src={config.logo}
                  alt={config.logoAlt}
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: "var(--radio-boton, 8px)",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
                <Typography
                  variant="h6"
                  component="div"
                  style={{
                    fontWeight: 700,
                    color: brandPalette.textPrimary,
                    lineHeight: 1.2,
                  }}
                >
                  {config.nombre}
                </Typography>
              </Link>
            </Box>

            {/* Columna 2: enlaces centrados (centro exacto) */}
            <Box sx={{ justifySelf: "center", display: "flex", gap: 4 }}>
              {enlaces.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  style={{ ...linkStyle(esActivo(item.href)), whiteSpace: "nowrap" }}
                >
                  {item.label}
                </Link>
              ))}
            </Box>

            {/* Columna 3: lupa y carrito (derecha, borde derecho del contenedor) */}
            <Box sx={{ justifySelf: "end", display: "flex", gap: 1 }}>
              <IconButton
                onClick={() => setSearchOpen(true)}
                color="inherit"
                sx={button40}
              >
                <SearchIcon sx={{ fontSize: 20 }} />
              </IconButton>
              <IconButton
                onClick={() => toggleDrawer()}
                color="inherit"
                sx={{
                  ...button40,
                  position: "relative",
                }}
              >
                <ShoppingCartIcon sx={{ fontSize: 20 }} />
                {itemCount > 0 && (
                  <Badge badgeContent={itemCount} color="error" sx={{ top: -2, right: -2 }} />
                )}
              </IconButton>
            </Box>
          </Box>

          {/* Bloque móvil y tablet (xs-md): visible solo en xs-md, width 100% */}
          <Box
            sx={{
              display: { xs: "flex", md: "flex", lg: "none" },
              width: "100%",
              maxWidth: 1280,
              mx: "auto",
              px: { xs: 2, md: 3 },
              alignItems: "center",
              justifyContent: "space-between",
              minHeight: 56,
            }}
          >
            <Box sx={{ flexShrink: 0, display: "flex", alignItems: "center", gap: 1 }}>
              <Link
                to="/"
                style={{
                  textDecoration: "none",
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                }}
              >
                <img
                  src={config.logo}
                  alt={config.logoAlt}
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: "var(--radio-boton, 8px)",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
                <Typography
                  variant="h6"
                  component="div"
                  style={{
                    fontWeight: 700,
                    color: brandPalette.textPrimary,
                    lineHeight: 1.2,
                  }}
                >
                  {config.nombre}
                </Typography>
              </Link>
            </Box>

            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <IconButton color="inherit" size="medium" onClick={handleMobileMenu}>
                <MenuIcon sx={{ fontSize: 22 }} />
              </IconButton>
              <IconButton
                onClick={() => setSearchOpen(true)}
                color="inherit"
                sx={button40}
              >
                <SearchIcon sx={{ fontSize: 20 }} />
              </IconButton>
              <IconButton
                onClick={() => toggleDrawer()}
                color="inherit"
                sx={{
                  ...button40,
                  position: "relative",
                }}
              >
                <ShoppingCartIcon sx={{ fontSize: 20 }} />
                {itemCount > 0 && (
                  <Badge badgeContent={itemCount} color="error" sx={{ top: -2, right: -2 }} />
                )}
              </IconButton>
            </Box>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Menú móvil y tablet (xs-md): entre 768 y 1023px se usa hamburguesa. */}
      <Menu
        anchorEl={mobileAnchorEl}
        open={Boolean(mobileAnchorEl)}
        onClose={handleMobileClose}
        sx={{
          mt: "56px",
          borderRadius: 2,
          boxShadow: "0 8px 24px rgba(26, 20, 16, 0.12)",
          border: `1px solid ${brandPalette.border}`,
        }}
      >
        {enlaces.map((item) => (
          <MenuItem
            key={item.href}
            component={Link}
            to={item.href}
            selected={esActivo(item.href)}
            sx={{ py: 1.5, fontWeight: 600, fontSize: "0.95rem", display: "block", width: "100%" }}
          >
            {item.label}
          </MenuItem>
        ))}
        <Divider sx={{ my: 0.5 }} />
        <MenuItem
          component="button"
          onClick={() => {
            handleMobileClose();
            toggleDrawer();
          }}
          sx={{ py: 1.5, fontWeight: 600, fontSize: "0.95rem", width: "100%", textAlign: "left", background: "none", border: "none", cursor: "pointer", color: brandPalette.textPrimary }}
        >
          Carrito
          <Badge badgeContent={itemCount} color="error" sx={{ top: 0, right: 0 }} />
        </MenuItem>
      </Menu>

      {/* Diálogo de búsqueda (lupa / Ctrl+K). */}
      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
};

export default Navbar;
