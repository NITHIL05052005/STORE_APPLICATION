import ProductCard from "../components/ProductCard";

export default function Home({ products, addToCart }) {
  return (
    <div className="px-12 pb-10">
      <h2 className="text-3xl font-bold mb-8 text-gray-800">Products For You</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} addToCart={addToCart} />
        ))}
      </div>
    </div>
  );
}
