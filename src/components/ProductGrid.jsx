
import ProductCard from "./ProductCard";

function ProductGrid({ products }) {
    if (!products.length) {
        return (
            <div className="py-16 text-center">
                <h3 className="text-xl font-bold text-stone-800">
                    No products found
                </h3>
                <p className="mt-2 text-stone-500">
                    Try another category or search term.
                </p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
                <ProductCard key={product.id} product={product} />
            ))}
        </div>
    );
}

export default ProductGrid;
