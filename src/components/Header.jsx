export default function Header({ cartCount, onCartClick }) {
    return (
        <header>
            <h2>ShopEase</h2>
            <span>Everyday shopping, made simple.</span>

            <button onClick={onCartClick}>
                Cart ({cartCount})
            </button>
        </header>
    );
}