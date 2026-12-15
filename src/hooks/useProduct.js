
import { useEffect, useState } from "react";
import { fetchProduct } from "../api/products";

export function useProduct(id) {
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(Boolean(id));
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!id) {
            setProduct(null);
            setLoading(false);
            return;
        }

        const controller = new AbortController();

        async function loadProduct() {
            setLoading(true);
            setError(null);

            try {
                const result = await fetchProduct(id, {
                    signal: controller.signal,
                });

                setProduct(result);
            } catch (err) {
                if (controller.signal.aborted) return;

                setError(err.message || "Failed to load product.");
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        loadProduct();

        return () => controller.abort();
    }, [id]);

    return {
        product,
        loading,
        error,
    };
}
