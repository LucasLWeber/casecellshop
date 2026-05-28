import ProductCard from "../../components/ProductCard";
import { useQuery } from "@tanstack/react-query";
import { listProducts } from "../../service/product.service";

export default function Home() {
  const { data, isPending, error } = useQuery({
    queryKey: ["products-data"],
    queryFn: listProducts,
    enabled: true,
  });

  if (!data || error) {
    return <p>Erro ao carregar os produtos</p>;
  }

  if (isPending) {
    return <p>Carregando os produtos...</p>;
  }

  return (
    <main className="flex-1 px-6 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight mb-1">
          Nossas capinhas
        </h1>
        <p className="text-sm">Proteção com estilo para o seu celular</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {data.map((product) => (
          <ProductCard key={product.sku} product={product} />
        ))}
      </div>
    </main>
  );
}
