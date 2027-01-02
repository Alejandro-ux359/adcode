import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useShop } from "../../context/ShopContext";
import { getPrecioVigente } from "../../utils/price";
import { formatPrice } from "../../utils/formatPrice";
import { Search as SearchIcon, X as XIcon } from "lucide-react";
import {
  Dialog,
  Box,
  Typography,
  IconButton,
} from "@mui/material";
import { brandPalette } from "../../theme/palette";

interface SearchDialogProps {
  open: boolean;
  onClose: () => void;
}

const MAX_RESULTS = 5;

export function SearchDialog({ open, onClose }: SearchDialogProps) {
  const navigate = useNavigate();
  const { state } = useCart();
  // El catálogo indexado por la búsqueda proviene de la capa de datos.
  const { products } = useShop();
  const currency = state.currency;
  const [term, setTerm] = useState("");
  const [results, setResults] = useState<typeof products>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  // Abrir con foco automático.
  useEffect(() => {
    if (open && inputRef.current) {
      inputRef.current.focus();
    }
  }, [open]);

  const handleClose = () => {
    setTerm("");
    setResults([]);
    onClose();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setTerm(value);
    if (!value) {
      setResults([]);
      return;
    }
    const q = value.toLowerCase();
    const filtered = products.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
    setResults(filtered.slice(0, MAX_RESULTS));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!term.trim()) return;
    handleClose();
    navigate(`/productos?search=${encodeURIComponent(term)}`);
  };

  const handleResultClick = (product: (typeof products)[number]) => {
    handleClose();
    navigate(`/productos?search=${encodeURIComponent(product.title)}`);
  };

  const iconStyle = {
    width: 20,
    height: 20,
    color: brandPalette.textSecondary,
    flexShrink: 0,
  } as React.CSSProperties;

  const inputStyle = {
    flex: 1,
    height: 56,
    border: "none",
    outline: "none",
    background: "transparent",
    fontSize: "1rem",
    color: brandPalette.textPrimary,
  } as React.CSSProperties;

  const xButtonStyle = {
    p: 0,
    width: 32,
    height: 32,
    color: brandPalette.textSecondary,
    "&:hover": { backgroundColor: "rgba(26, 20, 16, 0.04)" },
  };

  const resultItemStyle = {
    display: "flex",
    alignItems: "center",
    gap: 2,
    px: 1.5,
    py: 1,
    width: "100%",
    background: "transparent",
    border: "none",
    cursor: "pointer",
    textAlign: "left",
  } as React.CSSProperties;

  const imgStyle = {
    width: 48,
    height: 60,
    objectFit: "cover",
    borderRadius: 8,
    flexShrink: 0,
  } as React.CSSProperties;

  const titleStyle = {
    fontSize: "0.95rem",
    fontWeight: 600,
    color: brandPalette.textPrimary,
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  } as React.CSSProperties;

  const priceStyle = {
    fontSize: "0.8rem",
    color: brandPalette.textSecondary,
  } as React.CSSProperties;

  const emptyStyle = {
    py: 2,
    textAlign: "center",
    color: brandPalette.textSecondary,
    fontSize: "0.9rem",
  } as React.CSSProperties;

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth={false}
      sx={{
        "& .MuiDialog-container": {
          alignItems: "flex-start",
          justifyContent: "center",
        },
      }}
      slotProps={{
        paper: {
          sx: {
            width: "calc(100% - 32px)",
            maxWidth: 640,
            mt: "15vh",
            mx: 2,
            borderRadius: "12px",
          },
        },
        backdrop: {
          sx: {
            backgroundColor: "rgba(28,22,18,0.35)",
            backdropFilter: "blur(8px)",
          },
        },
      }}
    >
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{
          px: 2,
          py: 1.5,
          display: "flex",
          alignItems: "center",
          gap: 1,
          backgroundColor: brandPalette.surface,
          borderRadius: "12px 12px 0 0",
          borderBottom: `1px solid ${brandPalette.border}`,
        }}
      >
        <SearchIcon style={iconStyle} />
        <input
          ref={inputRef}
          autoFocus
          type="text"
          value={term}
          onChange={handleChange}
          placeholder="Buscar productos..."
          style={inputStyle}
        />
        {term && (
          <IconButton
            size="small"
            onClick={() => {
              setTerm("");
              setResults([]);
              inputRef.current?.focus();
            }}
            sx={xButtonStyle}
          >
            <XIcon style={iconStyle} />
          </IconButton>
        )}
      </Box>
      <Box
        sx={{
          px: 2,
          pb: 2,
          maxHeight: "calc(100vh - 220px)",
          overflowY: "auto",
        }}
      >
        {term && results.length === 0 ? (
          <Typography sx={emptyStyle}>
            No se encontraron productos
          </Typography>
        ) : (
          results.map((p) => (
            <Box
              key={p.id}
              component="button"
              type="button"
              onClick={() => handleResultClick(p)}
              sx={{
                ...resultItemStyle,
                "&:hover": { backgroundColor: brandPalette.surfaceHover },
              }}
            >
              <img src={p.image} alt={p.title} style={imgStyle} />
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Typography sx={titleStyle}>
                  {p.title}
                </Typography>
                <Typography sx={priceStyle}>
                  {formatPrice(getPrecioVigente(p), currency)}
                </Typography>
              </Box>
            </Box>
          ))
        )}
      </Box>
    </Dialog>
  );
}
