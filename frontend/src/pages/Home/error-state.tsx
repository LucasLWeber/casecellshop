export function ErrorState({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center gap-6 py-24 text-center">
      <div className="w-20 h-20 rounded-full bg-red-500/10 flex items-center justify-center text-red-500">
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
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
      </div>
      <div>
        <h2 className="text-(--text-h)">
          Não foi possível carregar os produtos
        </h2>
        <p className="text-(--text) text-sm mt-1">
          Verifique sua conexão ou tente novamente em instantes.
        </p>
      </div>
      <button
        onClick={onRetry}
        className="bg-(--accent) text-white px-6 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity cursor-pointer"
      >
        Tentar novamente
      </button>
    </div>
  );
}
