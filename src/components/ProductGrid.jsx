
import ProductCard from "./ProductCard";

function ProductGrid({ products, onDelete }) {
    if (!products || products.length === 0) {
        return (
            <div className="py-16 text-center">
                <h3 className="text-xl font-bold text-stone-800">
                    No products found
                </h3>
                <p className="mt-2 text-sm text-stone-500">
                    Try selecting another category.
                </p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
                <ProductCard
                    key={product.id}
                    product={product}
                    onDelete={onDelete}
                />
            ))}
        </div>
    );
}

export default ProductGrid;
