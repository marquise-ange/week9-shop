export const cacheTimes = {
    products: {
        staleTime: 30 * 1000,
        gcTime: 10 * 60 * 1000,
    },

    categories: {
        staleTime: 60 * 60 * 1000,
        gcTime: 24 * 60 * 60 * 1000,
    },

    details: {
        staleTime: 5 * 60 * 1000,
        gcTime: 30 * 60 * 1000,
    },

    related: {
        staleTime: 5 * 60 * 1000,
        gcTime: 30 * 60 * 1000,
    },
};