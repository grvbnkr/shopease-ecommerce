import { useEffect, useState } from "react";
import {
    getProducts,
    getCategories
} from "../services/productService";

export default function useProducts() {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function loadProducts() {
            try {
                const [productData, categoryData] =
                    await Promise.all([
                        getProducts(),
                        getCategories()
                    ]);

                setProducts(productData);
                setCategories(categoryData);
            } catch (err) {
                setError(err.message || "Something went wrong.");
            } finally {
                setLoading(false);
            }
        }

        loadProducts();
    }, []);

    return {
        products,
        categories,
        loading,
        error
    };
}