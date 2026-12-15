
import ProductCardSkeleton from "./ProductCardSkeleton";

function ProductGridSkeleton({ count = 8 }) {
    return (
        <div
            role="status"
            aria-label="Loading products"
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
            {Array.from({ length: count }).map((_, index) => (
                <ProductCardSkeleton key={index} />
            ))}

            <span className="sr-only">Loading products...</span>
        </div>
    );
}

export default ProductGridSkeleton;
