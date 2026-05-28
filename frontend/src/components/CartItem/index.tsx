import { useCart, type CartEntry } from '../../context/cart.context';

interface Props {
  entry: CartEntry;
}

export default function CartItem({ entry }: Props) {
  const { removeItem, updateQuantity } = useCart();
  const { product, quantity } = entry;

  const subtotal = (product.unit_price * quantity) / 100;

  return (
    <div className="flex items-center gap-4 py-4 border-b border-(--border) last:border-0">
      <img
        src={product.image_url}
        alt={`Capinha ${product.name}`}
        className="w-16 h-16 rounded-lg object-contain bg-white shrink-0"
      />

      <div className="flex-1 min-w-0">
        <p className="font-medium text-(--text-h) truncate text-sm">{product.name}</p>
        <p className="text-xs text-(--text) mt-0.5">{product.formated_unit_price} / un.</p>
      </div>

      <div className="flex items-center gap-1 shrink-0">
        <button
          onClick={() => updateQuantity(product.sku, -1)}
          aria-label="Diminuir quantidade"
          className="w-7 h-7 rounded-md border border-(--border) text-(--text) hover:border-(--accent) hover:text-(--accent) transition-colors flex items-center justify-center text-base leading-none cursor-pointer"
        >
          −
        </button>
        <span className="w-7 text-center text-sm font-medium text-(--text-h)">
          {quantity}
        </span>
        <button
          onClick={() => updateQuantity(product.sku, 1)}
          aria-label="Aumentar quantidade"
          className="w-7 h-7 rounded-md border border-(--border) text-(--text) hover:border-(--accent) hover:text-(--accent) transition-colors flex items-center justify-center text-base leading-none cursor-pointer"
        >
          +
        </button>
      </div>

      <p className="font-semibold text-(--text-h) text-sm w-20 text-right shrink-0">
        {subtotal.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
      </p>

      <button
        onClick={() => removeItem(product.sku)}
        aria-label={`Remover ${product.name} do carrinho`}
        className="text-(--text) hover:text-red-500 transition-colors ml-1 shrink-0 cursor-pointer"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polyline points="3 6 5 6 21 6" />
          <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
          <path d="M10 11v6" />
          <path d="M14 11v6" />
          <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
        </svg>
      </button>
    </div>
  );
}
