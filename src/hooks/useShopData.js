
import {
    keepPreviousData,
    useQuery,
    useQueryClient,
} from "@tanstack/react-query";

import {
    fetchProducts,
    fetchProductsByCategory,
    fetchCategories,
    searchProducts,
} from "../api/products";

const LIMIT = 12;

// Centralized query keys
export const productKeys = {
    all: ["products"],

    lists: () => [...productKeys.all, "list"],

    list: (filters) => [...productKeys.lists(), filters],

    details: () => [...productKeys.all, "detail"],

    detail: (id) => [...productKeys.details(), id],

    categories: () => ["categories"],
};

export function useShopData({
    category = "",
    page = 1,
    query = "",
} = {}) {
    const queryClient = useQueryClient();

    // Normalize filters
    const filters = {
        category,
        page,
        query: query.trim(),
    };

    // Calculate API offset
    const skip = (page - 1) * LIMIT;

    // Fetch products with TanStack Query
    const productsQuery = useQuery({
        queryKey: productKeys.list(filters),

        queryFn: ({ signal }) => {
            if (filters.query) {
                return searchProducts(filters.query, {
                    limit: LIMIT,
                    skip,
                    signal,
                });
            }

            if (filters.category) {
                return fetchProductsByCategory(
                    filters.category,
                    {
                        limit: LIMIT,
                        skip,
                        signal,
                    }
                );
            }

            return fetchProducts({
                limit: LIMIT,
                skip,
                signal,
            });
        },

        // Keep previous page visible during navigation
        placeholderData: keepPreviousData,
    });

    // Fetch categories independently
    const categoriesQuery = useQuery({
        queryKey: productKeys.categories(),

        queryFn: ({ signal }) =>
            fetchCategories({ signal }),

        staleTime: 5 * 60 * 1000,
    });

    const productData = productsQuery.data;

    // Update products in the cache
    function setProducts(updater) {
        queryClient.setQueryData(
            productKeys.list(filters),
            (current) => {
                if (!current) return current;

                const nextProducts =
                    typeof updater === "function"
                        ? updater(current.products)
                        : updater;

                return {
                    ...current,
                    products: nextProducts,
                };
            }
        );
    }

    // Update total in the cache
    function setTotal(updater) {
        queryClient.setQueryData(
            productKeys.list(filters),
            (current) => {
                if (!current) return current;

                const nextTotal =
                    typeof updater === "function"
                        ? updater(current.total)
                        : updater;

                return {
                    ...current,
                    total: nextTotal,
                };
            }
        );
    }

    return {
        products: productData?.products ?? [],

        categories: categoriesQuery.data ?? [],

        total: productData?.total ?? 0,

        setProducts,
        setTotal,

        loading:
            productsQuery.isPending ||
            categoriesQuery.isPending,

        isRefreshing:
            productsQuery.isFetching &&
            !productsQuery.isPending,

        // Identifies previous-page placeholder data
        isPlaceholderData:
            productsQuery.isPlaceholderData,

        error:
            productsQuery.error?.message ||
            categoriesQuery.error?.message ||
            null,

        refetch: productsQuery.refetch,
    };
}
