
function ProductCardSkeleton() {
    return (
        <article
            aria-hidden="true"
            className="overflow-hidden rounded-2xl border border-stone-200 bg-white"
        >
            {/* Image placeholder */}
            <div className="relative flex h-64 items-center justify-center bg-stone-100 p-6">
                <div className="h-full w-full rounded-xl bg-stone-200 motion-safe:animate-pulse" />

                {/* Category placeholder */}
                <div className="absolute left-4 top-4 h-6 w-20 rounded-full bg-stone-200 motion-safe:animate-pulse" />
            </div>

            {/* Product information placeholders */}
            <div className="space-y-4 p-5">
                <div className="flex items-center justify-between">
                    <div className="h-3 w-20 rounded bg-stone-200 motion-safe:animate-pulse" />
                    <div className="h-4 w-12 rounded bg-stone-200 motion-safe:animate-pulse" />
                </div>

                <div className="space-y-2">
                    <div className="h-5 w-full rounded bg-stone-200 motion-safe:animate-pulse" />
                    <div className="h-5 w-2/3 rounded bg-stone-200 motion-safe:animate-pulse" />
                </div>

                <div className="flex items-center justify-between">
                    <div className="h-7 w-20 rounded bg-stone-200 motion-safe:animate-pulse" />
                    <div className="h-4 w-28 rounded bg-stone-200 motion-safe:animate-pulse" />
                </div>
            </div>
        </article>
    );
}

export default ProductCardSkeleton;
