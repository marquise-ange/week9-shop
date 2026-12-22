
import { useQuery } from "@tanstack/react-query";
import {
    fetchProductsByCategory,
} from "../api/products";

export function useRelatedProducts(category) {
    return useQuery({
        queryKey: ["products", "related", category],

        queryFn: ({ signal }) =>
            fetchProductsByCategory(category, {
                limit: 4,
                skip: 0,
                signal,
            }),

        enabled: Boolean(category),
    });
}
