import ProductCard from "./ProductCard";

export default function ProductGrid({
  products,
  onAddToCart,
  onViewDetails
}) {
  return (
    <section className="products">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
          onViewDetails={onViewDetails}
        />
      ))}
    </section>
  );
}