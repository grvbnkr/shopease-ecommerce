export function getCartCount(cart) {
  return Object.values(cart).reduce(
    (total, quantity) => total + quantity,
    0
  );
}

export function getCartItems(products, cart) {
  return products
    .filter((product) => cart[product.id] > 0)
    .map((product) => ({
      ...product,
      quantity: cart[product.id]
    }));
}

export function getCartTotal(products, cart) {
  return products.reduce(
    (total, product) =>
      total + product.price * (cart[product.id] || 0),
    0
  );
}