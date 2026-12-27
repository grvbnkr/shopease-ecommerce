const API = "https://fakestoreapi.com";

export async function getProducts() {
    const response = await fetch(`${API}/products`);

    if (!response.ok) {
        throw new Error("Unable to load products.");
    }

    return response.json();
}

export async function getCategories() {
    const response = await fetch(`${API}/products/categories`);

    if (!response.ok) {
        throw new Error("Unable to load categories.");
    }

    return response.json();
}