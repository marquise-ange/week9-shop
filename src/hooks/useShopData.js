
import { useEffect, useState, useCallback } from "react";

import {
    fetchProducts,
    fetchProductsByCategory,
    fetchCategories,
    searchProducts,
} from "../api/products";

const LIMIT = 12;

export function useShopData({
    category = "",
    page = 1,
    query = "",
} = {}) {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [total, setTotal] = useState(0);
    const [loading, setLoading] = useState(true);
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [error, setError] = useState(null);
    const [retryCount, setRetryCount] = useState(0);

    // Retry the API request.
    const refetch = useCallback(() => {
        setRetryCount((previous) => previous + 1);
    }, []);

    useEffect(() => {
        const controller = new AbortController();

        async function loadShopData() {
            const hasPreviousProducts = products.length > 0;

            // Show the appropriate loading state.
            setLoading(!hasPreviousProducts);
            setIsRefreshing(hasPreviousProducts);
            setError(null);

            const skip = (page - 1) * LIMIT;

            try {
                let productRequest;

                // Search takes priority over category filtering.
                if (query.trim()) {
                    productRequest = searchProducts(query, {
                        limit: LIMIT,
                        skip,
                        signal: controller.signal,
                    });
                } else if (category) {
                    productRequest = fetchProductsByCategory(category, {
                        limit: LIMIT,
                        skip,
                        signal: controller.signal,
                    });
                } else {
                    productRequest = fetchProducts({
                        limit: LIMIT,
                        skip,
                        signal: controller.signal,
                    });
                }

                // Fetch products and categories simultaneously.
                const [productData, categoryData] = await Promise.all([
                    productRequest,
                    fetchCategories({
                        signal: controller.signal,
                    }),
                ]);

                setProducts(productData.products);
                setTotal(productData.total);
                setCategories(categoryData);

            } catch (err) {
                if (controller.signal.aborted) return;

                setError(
                    err.message || "Unable to load shop data."
                );

            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                    setIsRefreshing(false);
                }
            }
        }

        loadShopData();

        return () => controller.abort();

    }, [category, page, query, retryCount]);

    return {
        products,
        setProducts,
        categories,
        total,
        setTotal,
        loading,
        isRefreshing,
        error,
        refetch,
    };
}
