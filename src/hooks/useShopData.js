
import { useEffect, useState } from "react";
import {
    fetchProducts,
    fetchCategories,
} from "../api/products";

export function useShopData() {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const controller = new AbortController();

        async function loadShopData() {
            setLoading(true);
            setError(null);

            try {
                const [productData, categoryData] = await Promise.all([
                    fetchProducts({
                        limit: 12,
                        signal: controller.signal,
                    }),
                    fetchCategories({
                        signal: controller.signal,
                    }),
                ]);

                setProducts(productData.products);
                setCategories(categoryData);
            } catch (err) {
                if (controller.signal.aborted) return;

                setError(err.message || "Unable to load shop data.");
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        loadShopData();

        return () => controller.abort();
    }, []);

    return {
        products,
        categories,
        loading,
        error,
    };
}
