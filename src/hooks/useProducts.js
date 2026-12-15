
import { useEffect, useState } from "react";
import {
  fetchProducts,
  fetchProductsByCategory,
} from "../api/products";

export function useProducts({
  category = "",
  limit = 12,
  skip = 0,
} = {}) {
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      setLoading(true);
      setError(null);

      try {
        const result = category
          ? await fetchProductsByCategory(category, {
              limit,
              skip,
              signal: controller.signal,
            })
          : await fetchProducts({
              limit,
              skip,
              signal: controller.signal,
            });

        setProducts(result.products);
        setTotal(result.total);
      } catch (err) {
        if (controller.signal.aborted) return;

        setError(err.message || "Failed to load products.");
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadProducts();

    return () => controller.abort();
  }, [category, limit, skip]);

  return {
    products,
    total,
    loading,
    error,
  };
}
