
import ProductCard from "./ProductCard";

function ProductGrid({ products, onDelete, deleting, onView }) {
    return (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
                <ProductCard
                    key={product.id}
                    product={product}
                    onDelete={onDelete}
                    deleting={deleting}
                    onView={onView}
                />
            ))}
        </div>
    );
}

export default ProductGrid;
