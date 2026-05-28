import { useQuery } from '@tanstack/react-query';
import { listProducts } from '../../service/product.service';
import ProductCard from '../../components/ProductCard';
import { ProductSkeleton } from '../../components/ProductCard/skeleton';
import { ErrorState } from './error-state';

export default function Home() {
  const { data, isPending, isError, refetch } = useQuery({
    queryKey: ['products-data'],
    queryFn: listProducts,
  });

  return (
    <main className="flex-1 px-6 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight mb-1">
          Nossas capinhas
        </h1>
        <p className="text-(--text) text-sm">Proteção com estilo para o seu iPhone 16e</p>
      </div>

      {isError ? (
        <ErrorState onRetry={refetch} />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {isPending
            ? Array.from({ length: 4 }).map((_, i) => <ProductSkeleton key={i} />)
            : data.map((product) => <ProductCard key={product.sku} product={product} />)}
        </div>
      )}
    </main>
  );
}
