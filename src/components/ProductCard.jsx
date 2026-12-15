
function ProductCard({ product, onDelete }) {
    return (
        <article className="group overflow-hidden rounded-2xl border border-stone-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl">
            <div className="relative flex h-56 items-center justify-center overflow-hidden bg-stone-100 p-5">
                <img
                    src={product.thumbnail}
                    alt={product.title}
                    className="h-full w-full object-contain transition duration-500 group-hover:scale-105"
                    loading="lazy"
                />

                <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-semibold capitalize text-stone-700 shadow-sm">
                    {product.category}
                </span>
            </div>

            <div className="p-5">
                <div className="mb-2 flex items-center justify-between gap-3">
                    <span className="text-xs text-stone-500">
                        {product.brand || "MiniShop Collection"}
                    </span>

                    <span className="text-sm font-medium text-amber-600">
                        ★ {product.rating}
                    </span>
                </div>

                <h3 className="min-h-12 text-base font-bold text-stone-900">
                    {product.title}
                </h3>

                <div className="mt-4 flex items-center justify-between">
                    <p className="text-xl font-extrabold text-stone-900">
                        ${product.price?.toFixed(2)}
                    </p>

                    {onDelete && (
                        <button
                            type="button"
                            onClick={() => onDelete(product.id)}
                            className="rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50"
                        >
                            Delete
                        </button>
                    )}
                </div>
            </div>
        </article>
    );
}

export default ProductCard;
