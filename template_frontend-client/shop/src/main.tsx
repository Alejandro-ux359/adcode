import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import { CartProvider } from "./context/CartContext";
import { ShopProvider } from "./context/ShopContext";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/* ShopProvider es la capa más externa: provee configuración, productos
        y categorías a todo el árbol (ThemeProvider, carrito y páginas). */}
    <ShopProvider>
      <CartProvider>
        <App />
      </CartProvider>
    </ShopProvider>
  </StrictMode>
);