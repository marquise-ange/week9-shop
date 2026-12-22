
const FAVORITES_KEY = "minishop-favorites";

export function getFavoriteIds() {
    try {
        return JSON.parse(
            localStorage.getItem(FAVORITES_KEY) || "[]"
        );
    } catch {
        return [];
    }
}

export function saveFavoriteStatus(productId, isFavorite) {
    const favorites = getFavoriteIds();

    const updatedFavorites = isFavorite
        ? [...new Set([...favorites, productId])]
        : favorites.filter((id) => id !== productId);

    localStorage.setItem(
        FAVORITES_KEY,
        JSON.stringify(updatedFavorites)
    );
}

export function withFavoriteStatus(product) {
    if (!product) return product;

    return {
        ...product,
        isFavorite: getFavoriteIds().includes(product.id),
    };
}

export function withFavoriteStatusList(data) {
    if (!data?.products) return data;

    return {
        ...data,
        products: data.products.map(withFavoriteStatus),
    };
}
