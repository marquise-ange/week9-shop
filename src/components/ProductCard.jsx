
function ProductCard({
    product,
    onDelete,
    deleting,
    onView,
    onToggleFavorite,
    favoritePending = false,
}) {
    const isFavorite = product.isFavorite ?? false;

    return (
        <article className="group relative overflow-hidden rounded-2xl border border-stone-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl">

            {/* Favourite button */}
            {onToggleFavorite && (
                <button
                    type="button"
                    onClick={() => onToggleFavorite(product.id)}
                    disabled={favoritePending}
                    aria-label={
                        isFavorite
                            ? `Remove ${product.title} from favourites`
                            : `Add ${product.title} to favourites`
                    }
                    aria-pressed={isFavorite}
                    className={`absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white text-xl shadow-md transition hover:scale-110 disabled:cursor-not-allowed disabled:opacity-50 ${isFavorite
                            ? "text-red-500"
                            : "text-stone-400 hover:text-red-500"
                        }`}
                >
                    {isFavorite ? "♥" : "♡"}
                </button>
            )}

            {/* Product details button */}
            <button
                type="button"
                onClick={() => onView?.(product.id)}
                className="block w-full text-left"
                aria-label={`View ${product.title}`}
            >
                <div className="relative flex h-64 items-center justify-center overflow-hidden bg-stone-100 p-6">
                    <img
                        src={product.thumbnail}
                        alt={product.title}
                        className="h-full w-full object-contain transition duration-500 group-hover:scale-110"
                    />

                    <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-semibold capitalize text-stone-700 shadow-sm">
                        {product.category}
                    </span>
                </div>

                <div className="p-5">
                    <div className="mb-2 flex items-center justify-between gap-3">
                        <span className="text-xs font-medium uppercase tracking-wider text-stone-400">
                            {product.brand || "MINISHOP"}
                        </span>

                        <span className="text-sm font-semibold text-amber-600">
                            ★ {product.rating ?? "New"}
                        </span>
                    </div>

                    <h3 className="mb-3 line-clamp-2 min-h-12 text-base font-bold text-stone-900">
                        {product.title}
                    </h3>

                    <div className="flex items-center justify-between">
                        <p className="text-xl font-extrabold text-stone-900">
                            ${Number(product.price).toFixed(2)}
                        </p>

                        <span className="text-sm font-medium text-stone-500">
                            View product →
                        </span>
                    </div>
                </div>
            </button>

            {/* Delete button */}
            {onDelete && (
                <div className="px-5 pb-5">
                    <button
                        type="button"
                        onClick={() => onDelete(product.id)}
                        disabled={deleting}
                        className="w-full rounded-xl border border-red-200 px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {deleting ? "Processing..." : "Delete Product"}
                    </button>
                </div>
            )}
        </article>
    );
}

export default ProductCard;
