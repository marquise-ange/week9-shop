
import { useShopData } from "../hooks/useShopData";
import Navbar from "../components/Navbar";
import ProductGrid from "../components/ProductGrid";
import Loading from "../components/Loading";

function HomePage() {
    const { products, categories, loading, error } = useShopData();

    return (
        <div className="min-h-screen bg-[#faf9f6]">
            <Navbar />

            <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
                <div className="relative overflow-hidden rounded-3xl bg-stone-900 px-8 py-16 text-white sm:px-14 lg:py-24">
                    <div className="relative z-10 max-w-2xl">
                        <span className="mb-6 inline-block rounded-full border border-white/20 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">
                            Discover Something New
                        </span>

                        <h1 className="text-4xl font-black leading-tight sm:text-6xl">
                            Find Your
                            <span className="block text-amber-400">
                                Everyday Essentials.
                            </span>
                        </h1>

                        <p className="mt-6 max-w-lg text-base leading-7 text-stone-300">
                            Explore our collection of carefully selected products.
                            Quality, simplicity and great finds all in one place.
                        </p>

                        <a
                            href="#products"
                            className="mt-9 inline-flex rounded-full bg-amber-400 px-8 py-3.5 font-bold text-stone-950 transition hover:bg-amber-300"
                        >
                            Explore Products →
                        </a>
                    </div>

                    <div className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full border-[45px] border-white/5 sm:h-[450px] sm:w-[450px]" />
                </div>
            </section>

            <section
                id="products"
                className="mx-auto max-w-7xl px-5 pb-24 lg:px-8"
            >
                <div className="mb-8">
                    <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-amber-700">
                        Our Collection
                    </p>

                    <h2 className="text-3xl font-black text-stone-900 sm:text-4xl">
                        Featured Products
                    </h2>
                </div>

                {!loading && !error && (
                    <div className="mb-8 flex flex-wrap gap-3">
                        <button className="rounded-full bg-stone-900 px-5 py-2 text-sm font-semibold text-white">
                            All Products
                        </button>

                        {categories.map((category) => (
                            <button
                                key={category}
                                className="rounded-full border border-stone-300 bg-white px-5 py-2 text-sm font-medium capitalize text-stone-600 transition hover:border-amber-500 hover:text-amber-700"
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                )}

                {loading && <Loading />}

                {error && (
                    <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
                        <p className="font-semibold text-red-700">
                            Unable to load products.
                        </p>
                        <p className="mt-2 text-sm text-red-600">{error}</p>
                    </div>
                )}

                {!loading && !error && <ProductGrid products={products} />}
            </section>

            <footer className="bg-stone-900 px-5 py-10 text-center text-stone-300">
                <h2 className="text-xl font-black text-white">
                    MINI<span className="text-amber-400">SHOP.</span>
                </h2>
                <p className="mt-3 text-sm">
                    Simple shopping. Great discoveries.
                </p>
                <p className="mt-6 text-xs text-stone-500">
                    © {new Date().getFullYear()} MiniShop. All rights reserved.
                </p>
            </footer>
        </div>
    );
}

export default HomePage;
