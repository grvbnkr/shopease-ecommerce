export default function ProductModal({
  product,
  onClose,
  onAddToCart
}) {
  if (!product) return null;

  return (
    <div className="overlay" onClick={onClose}>
      <article
        className="modal"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="close" onClick={onClose}>
          Close
        </button>

        <img src={product.image} alt={product.title} />

        <h2>{product.title}</h2>

        <p>{product.description}</p>

        <h3>${product.price.toFixed(2)}</h3>

        <button onClick={() => onAddToCart(product.id)}>
          Add to cart
        </button>
      </article>
    </div>
  );
}