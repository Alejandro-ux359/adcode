import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useState } from "react";
import { ThemeProvider } from "./theme";
import { Box } from "@mui/material";
import Navbar from "./components/layout/Navbar";
import CartDrawer from "./components/cart/CartDrawer";
import HomePage from "./pages/HomePage";
import ProductsPage from "./pages/ProductsPage";
import ContactoPage from "./pages/ContactoPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import PrivacidadPage from "./pages/PrivacidadPage";
import TerminosPage from "./pages/TerminosPage";
import MantenimientoPage from "./pages/MantenimientoPage";
import NotFoundPage from "./pages/NotFoundPage";
import Footer from "./components/layout/Footer";
import { useCart } from "./context/CartContext";
import { useShop } from "./context/ShopContext";
import { estaEnModoMantenimiento } from "./lib/mantenimiento";
import ErrorBoundary from "./components/common/ErrorBoundary";
import SeoManager from "./components/common/SeoManager";
import { ErrorState } from "./components/common/DataStates";
import { safeErrorMessageFor } from "./services";

function AppContent() {
  const location = useLocation();
  const { config, status, error, reload } = useShop();
  // Modo mantenimiento: la configuración remota de la tienda (CMS) manda;
  // localStorage queda como respaldo local para desarrollo.
  const [mantenimientoLocal] = useState<boolean>(() => estaEnModoMantenimiento());
  const modoMantenimiento = config.mantenimiento.activo || mantenimientoLocal;
  const esNotFound = location.pathname === "/404";
  const ocultarLayout = modoMantenimiento || esNotFound;
  const mostrarFooter = !ocultarLayout;
  const { state, toggleDrawer } = useCart();

  // Fallo de la fuente de datos: pantalla de error con reintento en lugar de
  // un layout con identidad vacía. La 404 y el mantenimiento siguen siendo
  // alcanzables.
  if (status === "error" && !esNotFound && !modoMantenimiento) {
    return (
      <Box component="main" sx={{ minHeight: "100dvh" }}>
        {/* Mensaje seguro por tipo de error; el detalle técnico va a consola. */}
        <ErrorState
          message={error ? safeErrorMessageFor(error.kind) : undefined}
          onRetry={reload}
        />
      </Box>
    );
  }

  return (
    <Box component="div" sx={{ display: "flex", flexDirection: "column", minHeight: "100dvh", backgroundColor: "var(--mui-palette-background-default)" }}>
      {!ocultarLayout && <Navbar />}
      {!ocultarLayout && <CartDrawer isOpen={state.isDrawerOpen} onClose={() => toggleDrawer(false)} />}
      <Box component="main" sx={{ flex: "1 0 auto" }}>
        <ErrorBoundary resetSignal={location.pathname}>
          <Routes>
            <Route
              path="/"
              element={
                modoMantenimiento ? <MantenimientoPage /> : <HomePage />
              }
            />
            <Route path="/productos" element={<ProductsPage />} />
            <Route path="/contacto" element={<ContactoPage />} />
            <Route path="/producto/:id" element={<ProductDetailPage />} />
            <Route path="/terminos" element={<TerminosPage />} />
            <Route path="/privacidad" element={<PrivacidadPage />} />
            {/* Ruta 404: captura cualquier URL no encontrada */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </ErrorBoundary>
      </Box>
      {mostrarFooter && <Footer />}
    </Box>
  );
}

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <SeoManager />
        <AppContent />
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;