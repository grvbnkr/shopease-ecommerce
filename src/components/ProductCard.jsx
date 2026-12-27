export default function ProductCard({
    product,
    onAddToCart,
    onViewDetails
}) {
    return (
        <article className="product">
            <img
                src={product.image}
                alt={product.title}
                onClick={() => onViewDetails(product)}
            />

            <small>{product.category}</small>

            <h3>{product.title}</h3>

            <div className="product-bottom">
                <strong>${product.price.toFixed(2)}</strong>

                <button onClick={() => onAddToCart(product.id)}>
                    Add to cart
                </button>
            </div>

            <button
                className="details"
                onClick={() => onViewDetails(product)}
            >
                View details
            </button>
        </article>
    );
}