import type { CartItem, Currency } from "../../types";
import { Button } from "../../components/ui/button";
import { formatPrice } from "../../utils/formatPrice";

interface CartSummaryProps {
  items: CartItem[];
  total: number;
  currency: Currency;
  onCheckout: () => void;
}

const CartSummary = ({ items, total, currency, onCheckout }: CartSummaryProps) => {
  const itemCount = items.reduce((acc, i) => acc + i.quantity, 0);

  return (
    <div className="p-4 space-y-2">
      <h3 className="font-display text-xl font-bold text-text-primary">
        Resumen
      </h3>
      <div className="flex justify-between text-sm text-text-secondary">
        <span>Productos ({itemCount})</span>
        <span className="font-semibold text-text-primary">
          {formatPrice(total, currency)}
        </span>
      </div>
      <div className="flex justify-between text-sm text-text-muted">
        <span>Envío</span>
        <span>Calcular al finalizar</span>
      </div>
      <div className="flex justify-between pt-2 border-t border-border">
        <span className="font-semibold text-text-primary">Total</span>
        <span className="font-bold text-accent text-lg">
          {formatPrice(total, currency)}
        </span>
      </div>
      <Button
        className="w-full"
        onClick={onCheckout}
        disabled={items.length === 0}
      >
        {items.length === 0 ? "Tu carrito está vacío" : "Ir al pago"}
      </Button>
    </div>
  );
};

export default CartSummary;
