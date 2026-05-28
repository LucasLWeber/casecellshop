import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/cart.context';

export default function Header() {
  const navigate = useNavigate();
  const { itemCount } = useCart();

  return (
    <header className="sticky top-0 z-50 border-b border-(--border) bg-white/80 dark:bg-[#16171d]/80 backdrop-blur-sm">
      <div className="flex items-center justify-between px-6 py-4">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 font-semibold text-(--text-h) text-lg hover:text-(--accent) transition-colors"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
            <line x1="12" y1="18" x2="12.01" y2="18" />
          </svg>
          CaseCell
        </button>

        <button
          onClick={() => navigate('/checkout')}
          aria-label={`Ir para o carrinho — ${itemCount} ${itemCount === 1 ? 'item' : 'itens'}`}
          className="relative p-2 text-(--text) hover:text-(--accent) transition-colors rounded-lg hover:bg-(--accent-bg)"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="9" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
          </svg>

          {itemCount > 0 && (
            <span
              aria-live="polite"
              className="absolute -top-1 -right-1 bg-(--accent) text-white text-[10px] font-bold min-w-[18px] h-[18px] px-1 rounded-full flex items-center justify-center leading-none"
            >
              {itemCount > 99 ? '99+' : itemCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
