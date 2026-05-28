import { toast } from 'react-toastify';
import type { IProduct } from '../../models/product.model';
import { useCart } from '../../context/cart.context';

interface Props {
  product: IProduct;
}

export default function ProductCard({ product }: Props) {
  const { addItem, items } = useCart();
  const isInCart = items.some((e) => e.product.sku === product.sku);

  const handleAdd = () => {
    addItem(product);
    toast.success(`${product.name} adicionado ao carrinho!`);
  };

  return (
    <article className="group flex flex-col rounded-xl border border-(--border) bg-(--bg) overflow-hidden transition-all duration-200 hover:scale-[1.02] hover:shadow-lg">
      <div className="aspect-square overflow-hidden bg-(--code-bg)">
        <img
          src={product.image_url}
          alt={`Capinha ${product.name}`}
          className="w-full h-full object-contain bg-white transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-col flex-1 p-4 gap-3">
        <div className="flex flex-col items-start justify-between gap-2">
          <h2 className="text-sm font-semibold text-(--text-h) leading-tight line-clamp-2 flex-1">
            {product.name}
          </h2>
          <span className="shrink-0 text-xs px-2 py-0.5 rounded-full bg-(--accent-bg) text-(--accent) border border-(--accent-border) whitespace-nowrap">
            {product.color}
          </span>
        </div>

        <p className="text-xs text-(--text) line-clamp-2 flex-1 leading-relaxed">
          {product.description}
        </p>

        <p className="text-xl font-bold text-(--text-h)">
          {product.formated_unit_price}
        </p>

        <button
          onClick={handleAdd}
          className={`w-full py-2.5 px-4 rounded-lg text-sm font-medium transition-all duration-150 cursor-pointer ${
            isInCart
              ? 'bg-(--accent-bg) text-(--accent) border border-(--accent-border)'
              : 'bg-(--accent) text-white hover:opacity-90 active:scale-95'
          }`}
        >
          {isInCart ? 'Adicionado ✓' : 'Adicionar ao carrinho'}
        </button>
      </div>
    </article>
  );
}
