import { useNavigate } from 'react-router-dom';

export default function EmptyCart() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center gap-6 py-24 text-center">
      <div className="w-20 h-20 rounded-full bg-(--accent-bg) flex items-center justify-center text-(--accent)">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="36"
          height="36"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="9" cy="21" r="1" />
          <circle cx="20" cy="21" r="1" />
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
        </svg>
      </div>

      <div>
        <h2 className="text-(--text-h)">Seu carrinho está vazio</h2>
        <p className="text-(--text) text-sm mt-1">Adicione produtos para continuar com a compra</p>
      </div>

      <button
        onClick={() => navigate('/')}
        className="bg-(--accent) text-white px-6 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity cursor-pointer"
      >
        Ver produtos
      </button>
    </div>
  );
}
