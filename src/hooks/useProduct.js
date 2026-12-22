
import { useQuery } from "@tanstack/react-query";

import { fetchProduct } from "../api/products";
import { productKeys } from "./useShopData";
import { cacheTimes } from "../lib/queryConfig";

export function useProduct(id) {
    return useQuery({
        queryKey: productKeys.detail(id),

        queryFn: ({ signal }) =>
            fetchProduct(id, { signal }),

        enabled: id != null,

        // Product details freshness policy
        ...cacheTimes.details,
    });
}
