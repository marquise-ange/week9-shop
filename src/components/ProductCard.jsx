
function ProductCard({ product }) {
    return (
        <article className="group overflow-hidden rounded-2xl border border-stone-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl">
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
                        ★ {product.rating}
                    </span>
                </div>

                <h3 className="mb-3 line-clamp-2 min-h-12 text-base font-bold text-stone-900">
                    {product.title}
                </h3>

                <div className="flex items-center justify-between">
                    <p className="text-xl font-extrabold text-stone-900">
                        ${product.price?.toFixed(2)}
                    </p>

                    <span className="text-sm font-medium text-stone-500">
                        View product →
                    </span>
                </div>
            </div>
        </article>
    );
}

export default ProductCard;
