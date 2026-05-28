import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useCart } from '../../context/cart.context';
import CartItem from '../../components/CartItem';
import EmptyCart from '../../components/EmptyCart';
import { useMutation } from '@tanstack/react-query';
import { createCheckout } from '../../service/checkout.service';
import type { ICart } from '../../models/cart.model';

export default function Checkout() {
  const { items, clearCart } = useCart();
  const navigate = useNavigate();

  const { mutateAsync, isPending } = useMutation({
    mutationKey: ['checkout-mutation'],
    mutationFn: (data: ICart[]) => createCheckout(data),
  });

  const itemCount = items.reduce((acc, e) => acc + e.quantity, 0);
  const totalCents = items.reduce((acc, e) => acc + e.product.unit_price * e.quantity, 0);
  const totalFormatted = (totalCents / 100).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });

  const handleCheckout = async () => {
    const payload: ICart[] = items.map((e) => ({
      sku: e.product.sku,
      quantity: e.quantity,
    }));

    try {
      const result = await mutateAsync(payload);
      toast.success(`Pedido #${result.order} realizado com sucesso!`);
      clearCart();
    } catch (err) {
      const apiMessage =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message;
      toast.error(apiMessage ?? 'Erro ao processar o pedido. Tente novamente.');
    }
  };

  return (
    <main className="flex-1 px-6 py-10">
      <div className="flex flex-col items-start gap-4 mb-8">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-1.5 transition-colors text-sm cursor-pointer"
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
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
          Voltar
        </button>
        <h1 className="text-3xl font-semibold tracking-tight">
          Checkout
        </h1>
      </div>

      {items.length === 0 ? (
        <EmptyCart />
      ) : (
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          <section className="flex-1 rounded-xl border border-(--border) px-6" aria-label="Itens do carrinho">
            {items.map((entry) => (
              <CartItem key={entry.product.sku} entry={entry} />
            ))}
          </section>

          <aside className="lg:w-72 xl:w-80 w-full" aria-label="Resumo do pedido">
            <div className="rounded-xl border border-(--border) p-6 sticky top-24">
              <h2 className="mb-4">Resumo do pedido</h2>

              <div className="flex justify-between text-sm text-(--text) mb-2">
                <span>{itemCount} {itemCount === 1 ? 'item' : 'itens'}</span>
                <span>{totalFormatted}</span>
              </div>

              <div className="border-t border-(--border) pt-4 mt-4 flex justify-between font-semibold text-(--text-h)">
                <span>Total</span>
                <span className="text-lg">{totalFormatted}</span>
              </div>

              <button
                onClick={handleCheckout}
                disabled={isPending}
                className="w-full mt-5 bg-(--accent) text-white py-3 rounded-lg font-medium hover:opacity-90 transition-opacity disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer"
              >
                {isPending ? (
                  <>
                    <svg
                      className="animate-spin"
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      aria-hidden="true"
                    >
                      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                    </svg>
                    Processando...
                  </>
                ) : (
                  'Finalizar compra'
                )}
              </button>
            </div>
          </aside>
        </div>
      )}
    </main>
  );
}
