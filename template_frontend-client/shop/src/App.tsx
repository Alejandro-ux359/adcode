import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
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
import { estaEnModoMantenimiento } from "./lib/mantenimiento";

function AppContent() {
  const location = useLocation();
  const [modoMantenimiento, setModoMantenimiento] = useState<boolean>(false);
  const esNotFound = location.pathname === "/404";
  const ocultarLayout = modoMantenimiento || esNotFound;
  const mostrarFooter = !ocultarLayout;
  const { state, toggleDrawer } = useCart();

  useEffect(() => {
    setModoMantenimiento(estaEnModoMantenimiento());
  }, []);

  return (
    <Box component="div" sx={{ display: "flex", flexDirection: "column", minHeight: "100dvh", backgroundColor: "var(--mui-palette-background-default)" }}>
      {!ocultarLayout && <Navbar />}
      {!ocultarLayout && <CartDrawer isOpen={state.isDrawerOpen} onClose={() => toggleDrawer(false)} />}
      <Box component="main" sx={{ flex: "1 0 auto" }}>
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
      </Box>
      {mostrarFooter && <Footer />}
    </Box>
  );
}

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
