import {
  Drawer,
  Box,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  ListItemSecondaryAction,
  Avatar,
  Typography,
  Divider,
  Button,
  IconButton,
  Chip,
} from "@mui/material";
import {
  Delete as DeleteIcon,
  Remove as RemoveIcon,
  Add as AddIcon,
  ChevronLeft as ChevronLeftIcon,
  WhatsApp as WhatsAppIcon,
} from "@mui/icons-material";
import { useCart } from "../../context/CartContext";
import type { CartItem } from "../../types";
import { formatPrice } from "../../utils/formatPrice";
import { cmsConfig } from "../../data/cms.mock";
import { brandPalette } from "../../theme";

const CartDrawer = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const { state, removeItem, updateQuantity, clearCart, total, itemCount } = useCart();
  const { items } = state;
  // La moneda es la de los productos agregados, no la del selector.
  const currency = items[0]?.currency ?? state.currency;

  const detalle = items.map((item) => {
    const opciones = item.attributes.map((a) => `${a.name}: ${a.value}`).join(", ");
    return `- ${item.quantity} x ${item.title}${opciones ? ` (${opciones})` : ""}: ${formatPrice(item.price * item.quantity, item.currency)}`;
  });
  const mensaje = ["Hola, quiero hacer este pedido:", ...detalle, `Total: ${formatPrice(total, currency)}`].join("\n");
  const whatsappUrl = `https://wa.me/${cmsConfig.whatsapp}?text=${encodeURIComponent(mensaje)}`;

  const handleRemove = (item: CartItem) => () => {
    removeItem({ productId: item.productId, variantId: item.variantId });
  };

  const handleQuantityChange = (item: CartItem, delta: number) => () => {
    updateQuantity({
      productId: item.productId,
      variantId: item.variantId,
      quantity: Math.max(1, item.quantity + delta),
    });
  };

  return (
    <Drawer
      anchor="right"
      open={isOpen}
      onClose={onClose}
      transitionDuration={{ enter: 300, exit: 220 }}
      slotProps={{
        backdrop: {
          sx: {
            backgroundColor: "rgba(28,22,18,0.55)",
            backdropFilter: "blur(4px)",
          },
        },
      }}
      sx={{
        "& .MuiDrawer-paper": {
          width: { xs: "100%", sm: "460px" },
          maxWidth: { xs: "100vw", sm: "90vw" },
          position: "fixed",
          top: 0,
          right: 0,
          height: "100vh",
          border: "none",
          boxShadow: "0 12px 32px rgba(26, 20, 16, 0.12)",
          display: "flex",
          flexDirection: "column",
        },
      }}
    >
      <Box sx={{ px: 3, py: 3, borderBottom: `1px solid ${brandPalette.border}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Typography variant="h6" sx={{ fontWeight: 700, color: brandPalette.textPrimary }}>
          Tu carrito
        </Typography>
        <IconButton size="small" onClick={onClose} sx={{ color: brandPalette.textMuted }}>
          <ChevronLeftIcon />
        </IconButton>
      </Box>

      <Box sx={{ flex: 1, overflowY: "auto", px: 3, py: 2, display: "flex", flexDirection: "column", gap: 2 }}>
        {items.length === 0 ? (
          <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", py: 6, textAlign: "center" }}>
            <Typography variant="body2" color={brandPalette.textMuted} sx={{ mb: 2 }}>
              Tu carrito está vacío
            </Typography>
            <Button variant="outlined" sx={{ color: brandPalette.accent, borderColor: brandPalette.accent }} onClick={onClose}>
              Seguir comprando
            </Button>
          </Box>
        ) : (
          <>
            <List dense sx={{ flex: 1 }}>
              {items.map((item) => (
                <ListItem key={`${item.productId}|${item.variantId ?? ""}`} sx={{ pl: 0, pr: "150px", py: 1.5, borderBottom: `1px solid ${brandPalette.border}` }}>
                  <ListItemAvatar sx={{ minWidth: 72 }}>
                    <Avatar
                      src={item.image}
                      alt={item.title}
                      sx={{ width: 56, height: 56, objectFit: "cover", bgcolor: brandPalette.surfaceHover }}
                    />
                  </ListItemAvatar>
                  <ListItemText
                    primary={item.title}
                    secondary={
                      item.attributes.length > 0
                        ? item.attributes.map((a) => `${a.name}: ${a.value}`).join(" • ")
                        : ""
                    }
                    sx={{ flex: 1, fontSize: "0.9rem", color: brandPalette.textSecondary }}
                  />
                  <ListItemSecondaryAction sx={{ right: 0, display: "flex", alignItems: "center", gap: 0.5 }}>
                    <IconButton size="small" onClick={handleQuantityChange(item, -1)} sx={{ color: brandPalette.textMuted }}>
                      <RemoveIcon />
                    </IconButton>
                    <Chip size="small" label={item.quantity} sx={{ minWidth: 26, height: 26, fontSize: "0.8rem" }} />
                    <IconButton size="small" onClick={handleQuantityChange(item, 1)} sx={{ color: brandPalette.accent }}>
                      <AddIcon />
                    </IconButton>
                    <IconButton onClick={handleRemove(item)} sx={{ color: brandPalette.textMuted, ml: 1 }}>
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </ListItemSecondaryAction>
                </ListItem>
              ))}
            </List>
            <Divider sx={{ my: 1 }} />
            <Box sx={{ px: 0.5 }}>
              <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1, color: brandPalette.textSecondary, fontSize: "0.9rem" }}>
                <Typography>Productos ({itemCount})</Typography>
                <Typography sx={{ fontWeight: 600, color: brandPalette.textPrimary }}>
                  {formatPrice(total, currency)}
                </Typography>
              </Box>
              <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1, color: brandPalette.textMuted, fontSize: "0.85rem" }}>
                <Typography>Envío</Typography>
                <Typography>Se coordina por WhatsApp</Typography>
              </Box>
              <Divider sx={{ mb: 1.5 }} />
              <Box sx={{ display: "flex", justifyContent: "space-between", fontSize: "1.1rem", fontWeight: 700, color: brandPalette.accent }}>
                <Typography sx={{ fontWeight: 700 }}>Total</Typography>
                <Typography>{formatPrice(total, currency)}</Typography>
              </Box>
            </Box>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1, pt: 1, pb: 1 }}>
              <Button
                variant="contained"
                fullWidth
                size="large"
                startIcon={<WhatsAppIcon />}
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                sx={{ height: 48, borderRadius: "999px", fontWeight: 700, textTransform: "none", whiteSpace: "nowrap", bgcolor: brandPalette.whatsappDark, color: "#fff", "&:hover": { bgcolor: brandPalette.whatsappDark, color: "#fff", filter: "brightness(0.9)" } }}
              >
                Ir a WhatsApp
              </Button>
              <Button
                variant="outlined"
                fullWidth
                onClick={() => { clearCart(); onClose(); }}
                sx={{ height: 44, borderRadius: "999px", fontWeight: 600, textTransform: "none", color: brandPalette.textSecondary, borderColor: brandPalette.border }}
              >
                Vaciar carrito
              </Button>
            </Box>
          </>
        )}
      </Box>
    </Drawer>
  );
};

export default CartDrawer;