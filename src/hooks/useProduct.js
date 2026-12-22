
import { useQuery } from "@tanstack/react-query";

import { fetchProduct } from "../api/products";
import { productKeys } from "./useShopData";

export function useProduct(id) {
    return useQuery({
        queryKey: productKeys.detail(id),

        queryFn: ({ signal }) =>
            fetchProduct(id, { signal }),

        enabled: id != null,
    });
}
