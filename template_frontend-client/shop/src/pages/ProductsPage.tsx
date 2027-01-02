import { useState, useEffect, useMemo, type ReactNode } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import {
  Box,
  Typography,
  Button,
  Chip,
  Slider,
  TextField,
  FormControlLabel,
  Checkbox,
  Radio,
  Drawer,
  IconButton,
  Select,
  MenuItem,
} from "@mui/material";
import {
  Category as CategoryIcon,
  Close as CloseIcon,
  Tune as TuneIcon,
} from "@mui/icons-material";
import type { Product } from "../types";
import { getPrecioVigente } from "../utils/price";
import { formatPrice } from "../utils/formatPrice";
import { brandPalette } from "../theme/palette";
import ProductCard from "../components/products/ProductCard";
import { useCart } from "../context/CartContext";
import { useShop } from "../context/ShopContext";
import { ErrorState, LoadingState } from "../components/common/DataStates";
import { safeErrorMessageFor } from "../services";
import OfertasCarousel from "../components/products/OfertasCarousel";

const ORDENES = [
  { value: "mas-vendidos", label: "Más vendidos" },
  { value: "precio-menor", label: "Precio: menor a mayor" },
  { value: "precio-mayor", label: "Precio: mayor a menor" },
  { value: "descuento", label: "Mayor descuento" },
] as const;

type Orden = (typeof ORDENES)[number]["value"];
type Producto = Product;

const descuento = (p: Producto) =>
  p.price > 0
    ? Math.round(((p.price - getPrecioVigente(p)) / p.price) * 100)
    : 0;

const ProductsPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { state, setCurrency } = useCart();
  // Productos, categorías y monedas provienen de la capa de datos de la
  // tienda (configuración administrable), no de una fuente fija.
  const { products, categories, config, status, error, reload } = useShop();
  const currency = state.currency;
  const listaCategorias = useMemo(
    () => categories.filter((c) => c.slug !== "todas"),
    [categories],
  );

  // ---------- Filtros (valores iniciales desde la URL) ----------
  const [seleccionadas, setSeleccionadas] = useState<Set<string>>(
    () => new Set(searchParams.getAll("cat")),
  );
  const [precioMin, setPrecioMin] = useState(
    () => searchParams.get("pmin") ?? "",
  );
  const [precioMax, setPrecioMax] = useState(
    () => searchParams.get("pmax") ?? "",
  );
  const [soloPromo, setSoloPromo] = useState(
    () => searchParams.get("promo") === "1",
  );
  const [valoracionMin, setValoracionMin] = useState<number | "">(() => {
    const rating = searchParams.get("rating");
    return rating ? Number(rating) : "";
  });
  const [orden, setOrden] = useState<Orden>(() => {
    const valor = searchParams.get("orden");
    return ORDENES.find((o) => o.value === valor)?.value ?? "mas-vendidos";
  });
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Estos dos se leen siempre de la URL (buscador del header y "Ver todo")
  const search = searchParams.get("search") ?? "";
  const filtro = searchParams.get("filtro") ?? "";

  useEffect(() => {
    const code = searchParams.get("moneda");
    const moneda = config.monedas.find((m) => m.code === code);
    if (moneda) setCurrency(moneda);
    // Solo al montar
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ---------- Sincronizar filtros a la URL ----------
  useEffect(() => {
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (filtro) params.set("filtro", filtro);
    seleccionadas.forEach((c) => params.append("cat", c));
    if (precioMin !== "") params.set("pmin", precioMin);
    if (precioMax !== "") params.set("pmax", precioMax);
    if (soloPromo) params.set("promo", "1");
    if (valoracionMin !== "") params.set("rating", String(valoracionMin));
    params.set("orden", orden);
    params.set("moneda", currency.code);
    navigate(`?${params.toString()}`, { replace: true });
  }, [
    search,
    filtro,
    seleccionadas,
    precioMin,
    precioMax,
    soloPromo,
    valoracionMin,
    orden,
    currency.code,
    navigate,
  ]);

  // ---------- Datos derivados ----------
  const precios = products.map((p) => getPrecioVigente(p));
  const minPrice = precios.length > 0 ? Math.min(...precios) : 0;
  const maxPrice = precios.length > 0 ? Math.max(...precios) : 0;

  const texto = search.trim().toLowerCase();
  const resultados = products
    .filter((p) => {
      const precio = getPrecioVigente(p);
      if (
        texto &&
        !`${p.title} ${p.shortDescription ?? ""}`.toLowerCase().includes(texto)
      )
        return false;
      if (filtro === "mas-vendidos" && !((p.salesCount ?? 0) > 0)) return false;
      if ((filtro === "promo" || soloPromo) && !(precio < p.price))
        return false;
      if (
        seleccionadas.size > 0 &&
        !seleccionadas.has(p.categoryId || p.category)
      )
        return false;
      if (precioMin !== "" && precio < Number(precioMin)) return false;
      if (precioMax !== "" && precio > Number(precioMax)) return false;
      if (valoracionMin !== "" && (p.rating ?? 0) < valoracionMin) return false;
      return true;
    })
    .sort((a, b) => {
      if (orden === "precio-menor")
        return getPrecioVigente(a) - getPrecioVigente(b);
      if (orden === "precio-mayor")
        return getPrecioVigente(b) - getPrecioVigente(a);
      if (orden === "descuento") return descuento(b) - descuento(a);
      return (b.salesCount ?? 0) - (a.salesCount ?? 0);
    });

  // ---------- Acciones ----------
  const toggleCategoria = (id: string) => {
    const next = new Set(seleccionadas);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setSeleccionadas(next);
  };

  const quitarParametro = (key: string) => {
    const params = new URLSearchParams(searchParams);
    params.delete(key);
    navigate(`?${params.toString()}`, { replace: true });
  };

  const limpiarTodo = () => {
    setSeleccionadas(new Set());
    setPrecioMin("");
    setPrecioMax("");
    setSoloPromo(false);
    setValoracionMin("");
    setOrden("mas-vendidos");
    navigate("/productos", { replace: true });
  };

  // ---------- Etiquetas de filtros activos ----------
  const activos: { key: string; label: string; onRemove: () => void }[] = [];
  if (search)
    activos.push({
      key: "search",
      label: `Búsqueda: ${search}`,
      onRemove: () => quitarParametro("search"),
    });
  if (filtro)
    activos.push({
      key: "filtro",
      label: filtro === "promo" ? "En promoción" : "Más vendidos",
      onRemove: () => quitarParametro("filtro"),
    });
  seleccionadas.forEach((id) =>
    activos.push({
      key: `cat-${id}`,
      label: listaCategorias.find((c) => c.id === id)?.name ?? id,
      onRemove: () => toggleCategoria(id),
    }),
  );
  if (precioMin !== "")
    activos.push({
      key: "pmin",
      label: `Precio mín. ${formatPrice(Number(precioMin), currency)}`,
      onRemove: () => setPrecioMin(""),
    });
  if (precioMax !== "")
    activos.push({
      key: "pmax",
      label: `Precio máx. ${formatPrice(Number(precioMax), currency)}`,
      onRemove: () => setPrecioMax(""),
    });
  if (soloPromo)
    activos.push({
      key: "promo",
      label: "Solo en promoción",
      onRemove: () => setSoloPromo(false),
    });
  if (valoracionMin !== "")
    activos.push({
      key: "rating",
      label: `${valoracionMin}★ o más`,
      onRemove: () => setValoracionMin(""),
    });

  // ---------- Estados de carga y error (fuente de datos) ----------
  if (status === "loading") return <LoadingState message="Cargando el catálogo…" />;
  if (status === "error") {
    return (
      <ErrorState
        message={error ? safeErrorMessageFor(error.kind) : undefined}
        onRetry={reload}
      />
    );
  }
  // ---------- Panel de filtros (escritorio y móvil) ----------
  const filtros = (
    <Box>
      <Seccion titulo="Categorías">
        {listaCategorias.map((cat) => (
          <FormControlLabel
            key={cat.id}
            label={`${cat.name} (${
              products.filter((p) => (p.categoryId || p.category) === cat.id)
                .length
            })`}
            control={
              <Checkbox
                checked={seleccionadas.has(cat.id)}
                onChange={() => toggleCategoria(cat.id)}
                sx={{ "&.Mui-checked": { color: brandPalette.accent } }}
              />
            }
          />
        ))}
      </Seccion>

      <Seccion titulo="Precio">
        <Box sx={{ px: "10px" }}>
          <Slider
            value={[
              Number(precioMin || minPrice),
              Number(precioMax || maxPrice),
            ]}
            min={minPrice}
            max={maxPrice}
            step={1}
            onChange={(_, value) => {
              const [min, max] = value as number[];
              setPrecioMin(String(min));
              setPrecioMax(String(max));
            }}
            sx={{ color: brandPalette.accent }}
          />
        </Box>
        <Box sx={{ display: "flex", gap: 1, mt: 1 }}>
          <TextField
            label="Mín."
            type="number"
            size="small"
            value={precioMin}
            onChange={(e) => setPrecioMin(e.target.value)}
          />
          <TextField
            label="Máx."
            type="number"
            size="small"
            value={precioMax}
            onChange={(e) => setPrecioMax(e.target.value)}
          />
        </Box>
      </Seccion>

      <Seccion titulo="Ofertas">
        <FormControlLabel
          label="Solo en promoción"
          control={
            <Checkbox
              checked={soloPromo}
              onChange={(e) => setSoloPromo(e.target.checked)}
              sx={{ "&.Mui-checked": { color: brandPalette.accent } }}
            />
          }
        />
      </Seccion>

      <Seccion titulo="Valoración">
        <Box sx={{ display: "flex", flexWrap: "wrap" }}>
          {([0, 3, 4, 4.5, 5] as const).map((val) => {
            const activa =
              val === 0 ? valoracionMin === "" : valoracionMin === val;
            return (
              <Button
                key={val}
                size="small"
                onClick={() => setValoracionMin(val === 0 ? "" : val)}
                sx={{
                  minWidth: 0,
                  color: activa
                    ? brandPalette.accent
                    : brandPalette.textPrimary,
                  fontWeight: activa ? 700 : 400,
                }}
              >
                {val === 0 ? "Todas" : `${val}★`}
              </Button>
            );
          })}
        </Box>
      </Seccion>

      <Seccion titulo="Moneda">
        {config.monedas.map((m) => (
          <FormControlLabel
            key={m.code}
            label={m.code}
            control={
              <Radio
                checked={currency.code === m.code}
                onChange={() => setCurrency(m)}
                sx={{ "&.Mui-checked": { color: brandPalette.accent } }}
              />
            }
          />
        ))}
      </Seccion>
    </Box>
  );

  // ---------- Render ----------
  return (
    <Box sx={{ backgroundColor: brandPalette.bg }}>
      <OfertasCarousel />

      <Box
        sx={{
          width: "100%",
          maxWidth: 1280,
          mx: "auto",
          px: { xs: 2, md: 3 },
          py: 3,
          display: "grid",
          gridTemplateColumns: {
            xs: "minmax(0, 1fr)",
            lg: "260px minmax(0, 1fr)",
          },
          alignItems: "start",
          gap: 4,
        }}
      >
        <Box sx={{ display: { xs: "none", lg: "block" } }}>{filtros}</Box>

        <Box sx={{ minWidth: 0 }}>
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 2,
              mb: 2,
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <CategoryIcon sx={{ color: brandPalette.accent, fontSize: 20 }} />
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                {resultados.length} resultado
                {resultados.length !== 1 ? "s" : ""}
              </Typography>
              <Button
                variant="outlined"
                size="small"
                startIcon={<TuneIcon />}
                onClick={() => setDrawerOpen(true)}
                sx={{
                  display: { xs: "inline-flex", lg: "none" },
                  color: brandPalette.accent,
                  borderColor: brandPalette.accent,
                }}
              >
                Filtros
              </Button>
            </Box>

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                width: { xs: "100%", sm: "auto" },
              }}
            >
              <Typography variant="body2" color={brandPalette.textSecondary}>
                Ordenar por:
              </Typography>
              <Select
                size="small"
                value={orden}
                onChange={(e) => setOrden(e.target.value as Orden)}
                inputProps={{ "aria-label": "Ordenar por" }}
                sx={{
                  width: { xs: "auto", sm: 210 },
                  flex: { xs: 1, sm: "none" },
                  backgroundColor: "#fff",
                  borderRadius: "8px",
                }}
              >
                {ORDENES.map((o) => (
                  <MenuItem key={o.value} value={o.value}>
                    {o.label}
                  </MenuItem>
                ))}
              </Select>
            </Box>
          </Box>

          {activos.length > 0 && (
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 2 }}>
              {activos.map((f) => (
                <Chip
                  key={f.key}
                  label={f.label}
                  size="small"
                  onDelete={f.onRemove}
                />
              ))}
              <Button
                size="small"
                onClick={limpiarTodo}
                sx={{ color: brandPalette.accent }}
              >
                Limpiar todo
              </Button>
            </Box>
          )}

          {resultados.length === 0 ? (
            <Box sx={{ py: 12, textAlign: "center" }}>
              <Typography variant="h6" sx={{ mb: 1 }}>
                No se encontraron productos
              </Typography>
              <Typography
                variant="body2"
                color={brandPalette.textSecondary}
                sx={{ mb: 2 }}
              >
                Intenta cambiar los filtros o busca otro término.
              </Typography>
              <Button
                variant="outlined"
                onClick={limpiarTodo}
                sx={{
                  color: brandPalette.accent,
                  borderColor: brandPalette.accent,
                }}
              >
                Limpiar filtros
              </Button>
            </Box>
          ) : (
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "repeat(2, minmax(0, 1fr))",
                  lg: "repeat(3, minmax(0, 1fr))",
                },
                gap: { xs: "12px", md: "32px" },
              }}
            >
              {resultados.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </Box>
          )}
        </Box>
      </Box>

      <Drawer
        anchor="left"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        sx={{ "& .MuiDrawer-paper": { width: "85vw", maxWidth: 420 } }}
      >
        <Box sx={{ p: 3 }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 2,
            }}
          >
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              Filtros
            </Typography>
            <IconButton
              aria-label="Cerrar filtros"
              onClick={() => setDrawerOpen(false)}
            >
              <CloseIcon />
            </IconButton>
          </Box>
          {filtros}
          <Button
            variant="contained"
            fullWidth
            onClick={() => setDrawerOpen(false)}
            sx={{ mt: 2, bgcolor: brandPalette.accent, color: "#fff" }}
          >
            Ver resultados
          </Button>
        </Box>
      </Drawer>
    </Box>
  );
};

// ---------- Componentes auxiliares ----------
const Seccion = ({
  titulo,
  children,
}: {
  titulo: string;
  children: ReactNode;
}) => {
  const [abierta, setAbierta] = useState(true);
  return (
    <Box sx={{ borderBottom: `1px solid ${brandPalette.border}`, py: 1 }}>
      <Button
        fullWidth
        onClick={() => setAbierta(!abierta)}
        aria-expanded={abierta}
        sx={{
          justifyContent: "space-between",
          px: 0,
          color: brandPalette.textPrimary,
          fontWeight: 600,
          fontSize: "0.8rem",
          textTransform: "uppercase",
        }}
      >
        {titulo}
        <span>{abierta ? "−" : "+"}</span>
      </Button>
      {abierta && (
        <Box sx={{ display: "flex", flexDirection: "column", py: 1 }}>
          {children}
        </Box>
      )}
    </Box>
  );
};

export default ProductsPage;
