import { useMemo, useRef, useState } from "react";

import Header from "./components/Header";
import Hero from "./components/Hero";
import ProductFilters from "./components/ProductFilters";
import ProductGrid from "./components/ProductGrid";
import CartSection from "./components/CartSection";
import ProductModal from "./components/ProductModal";

import useProducts from "./hooks/useProducts";

import {
  getCartCount,
  getCartItems,
  getCartTotal
} from "./utils/cartUtils";

import "./App.css";

export default function App() {
  // Product data
  const {
    products,
    categories,
    loading,
    error
  } = useProducts();

  // Filter state
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");

  // Cart state
  const [cart, setCart] = useState({});

  // Modal state
  const [selected, setSelected] = useState(null);

  // Cart section reference
  const cartRef = useRef(null);

  // Filter products
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        category === "all" ||
        product.category === category;

      const matchesSearch = product.title
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [products, category, search]);

  // Cart calculations
  const cartCount = getCartCount(cart);

  const cartItems = useMemo(
    () => getCartItems(products, cart),
    [products, cart]
  );

  const cartTotal = getCartTotal(products, cart);

  // Add product to cart
  function addToCart(id) {
    setCart((previous) => ({
      ...previous,
      [id]: (previous[id] || 0) + 1
    }));
  }

  // Change product quantity
  function changeQuantity(id, amount) {
    setCart((previous) => ({
      ...previous,
      [id]: Math.max(0, (previous[id] || 0) + amount)
    }));
  }

  // Scroll to cart
  function scrollToCart() {
    cartRef.current?.scrollIntoView({
      behavior: "smooth"
    });
  }

  return (
    <main>
      <Header
        cartCount={cartCount}
        onCartClick={scrollToCart}
      />

      <Hero />

      <ProductFilters
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        categories={categories}
      />

      {loading && (
        <p className="message">
          Loading products...
        </p>
      )}

      {error && (
        <p className="message error">
          {error}
        </p>
      )}

      {!loading && !error && (
        <>
          {filteredProducts.length > 0 ? (
            <ProductGrid
              products={filteredProducts}
              onAddToCart={addToCart}
              onViewDetails={setSelected}
            />
          ) : (
            <p className="message">
              No matching products found.
            </p>
          )}
        </>
      )}

      <div ref={cartRef}>
        <CartSection
          cartItems={cartItems}
          cartCount={cartCount}
          cartTotal={cartTotal}
          onQuantityChange={changeQuantity}
        />
      </div>

      <ProductModal
        product={selected}
        onClose={() => setSelected(null)}
        onAddToCart={addToCart}
      />
    </main>
  );
}