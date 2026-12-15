
function ProductDetailsSkeleton() {
    return (
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
            {/* Product image */}
            <div className="flex h-96 items-center justify-center rounded-2xl bg-stone-100 p-8">
                <div className="h-full w-full rounded-xl bg-stone-200 motion-safe:animate-pulse" />
            </div>

            {/* Product information */}
            <div className="space-y-6 py-4">
                <div className="h-4 w-28 rounded bg-stone-200 motion-safe:animate-pulse" />

                <div className="space-y-3">
                    <div className="h-8 w-3/4 rounded bg-stone-200 motion-safe:animate-pulse" />
                    <div className="h-8 w-1/2 rounded bg-stone-200 motion-safe:animate-pulse" />
                </div>

                <div className="h-6 w-24 rounded bg-stone-200 motion-safe:animate-pulse" />

                <div className="space-y-2">
                    <div className="h-4 w-full rounded bg-stone-200 motion-safe:animate-pulse" />
                    <div className="h-4 w-full rounded bg-stone-200 motion-safe:animate-pulse" />
                    <div className="h-4 w-2/3 rounded bg-stone-200 motion-safe:animate-pulse" />
                </div>

                <div className="h-12 w-40 rounded-xl bg-stone-200 motion-safe:animate-pulse" />
            </div>
        </div>
    );
}

export default ProductDetailsSkeleton;
