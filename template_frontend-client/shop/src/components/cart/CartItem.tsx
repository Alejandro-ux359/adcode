import type { CartItem } from "../../types";
import { formatPrice } from "../../utils/formatPrice";

interface CartItemProps {
  item: CartItem;
  onQuantityChange: (quantity: number) => void;
  onRemove: () => void;
}

const CartItem = ({ item, onQuantityChange, onRemove }: CartItemProps) => {
  const attributesLabel = item.attributes
    .map((a) => `${a.name}: ${a.value}`)
    .join(" • ");

  return (
    <div className="cart-item flex gap-3 py-2 border-b border-border">
      <img
        src={item.image}
        alt={item.title}
        className="w-16 h-16 object-cover rounded-md bg-surface-hover flex-shrink-0"
      />
      <div className="flex-1 flex flex-col gap-2">
        <h4 className="text-sm font-semibold text-text-primary line-clamp-1">
          {item.title}
        </h4>
        {attributesLabel && (
          <p className="text-xs text-text-muted">{attributesLabel}</p>
        )}
        <div className="flex items-end justify-between gap-2">
          <span className="text-sm font-bold text-text-primary">
            {formatPrice(item.price, item.currency)}
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => onQuantityChange(Math.max(1, item.quantity - 1))}
              className="w-8 h-8 rounded-md border border-border bg-surface flex items-center justify-center text-text-primary hover:border-accent hover:text-accent transition-colors"
              aria-label="Disminuir cantidad"
            >
              −
            </button>
            <span className="text-sm font-medium text-text-primary min-w-[20px] text-center">
              {item.quantity}
            </span>
            <button
              onClick={() => onQuantityChange(item.quantity + 1)}
              className="w-8 h-8 rounded-md border border-border bg-surface flex items-center justify-center text-text-primary hover:border-accent hover:text-accent transition-colors"
              aria-label="Aumentar cantidad"
            >
              +
            </button>
            <button
              onClick={onRemove}
              className="text-xs font-medium text-text-secondary hover:text-text-primary px-2"
              aria-label="Eliminar producto"
            >
              Eliminar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
