
import { useQuery, useQueryClient } from "@tanstack/react-query";

import { fetchProduct } from "../api/products";
import { productKeys } from "./useShopData";
import { cacheTimes } from "../lib/queryConfig";
import { withFavoriteStatus } from "../lib/favorites";

export function useProduct(id) {
    const queryClient = useQueryClient();

    return useQuery({
        queryKey: productKeys.detail(id),

        queryFn: ({ signal }) =>
            fetchProduct(id, { signal }).then(withFavoriteStatus),

        enabled: id != null,

        // Seed details from an existing products-list cache
        initialData: () => {
            const cachedQueries =
                queryClient.getQueriesData({
                    queryKey: productKeys.lists(),
                });

            for (const [, data] of cachedQueries) {
                const product = data?.products?.find(
                    (item) => item.id === id
                );

                if (product) {
                    return withFavoriteStatus(product);
                }
            }

            return undefined;
        },

        // Preserve the original cache timestamp
        initialDataUpdatedAt: () => {
            const cachedQueries =
                queryClient.getQueriesData({
                    queryKey: productKeys.lists(),
                });

            for (const [queryKey, data] of cachedQueries) {
                const product = data?.products?.find(
                    (item) => item.id === id
                );

                if (product) {
                    return queryClient.getQueryState(
                        queryKey
                    )?.dataUpdatedAt;
                }
            }

            return undefined;
        },

        ...cacheTimes.details,
    });
}
