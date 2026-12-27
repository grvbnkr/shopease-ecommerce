export default function CartSection({
  cartItems,
  cartCount,
  cartTotal,
  onQuantityChange
}) {
  return (
    <section className="cart-section" id="cart">
      <h2>Your Shopping Cart</h2>

      {cartCount === 0 && (
        <p>Your cart is empty.</p>
      )}

      {cartItems.map((product) => (
        <div className="cart-item" key={product.id}>
          <span>{product.title}</span>

          <div>
            <button
              onClick={() => onQuantityChange(product.id, -1)}
            >
              -
            </button>

            <strong>{product.quantity}</strong>

            <button
              onClick={() => onQuantityChange(product.id, 1)}
            >
              +
            </button>
          </div>
        </div>
      ))}

      <h3>Subtotal: ${cartTotal.toFixed(2)}</h3>

      <small>
        Demo project. Online payment is not implemented.
      </small>
    </section>
  );
}