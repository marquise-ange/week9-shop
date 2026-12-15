
import { useEffect, useState } from "react";
import { useShopData } from "../hooks/useShopData";
import Navbar from "../components/Navbar";
import ProductGrid from "../components/ProductGrid";
import Loading from "../components/Loading";

const LIMIT = 12;

function getUrlState() {
    const params = new URLSearchParams(window.location.search);

    const page = Number(params.get("page")) || 1;
    const search = params.get("search") || "";

    return {
        category: params.get("category") || "",
        page: Number.isInteger(page) && page > 0 ? page : 1,
        search,
    };
}

function HomePage() {
    const [filters, setFilters] = useState(getUrlState);

    const [searchInput, setSearchInput] = useState(
        () => getUrlState().search
    );

    const {
        products,
        categories,
        total,
        loading,
        error,
    } = useShopData({
        category: filters.category,
        page: filters.page,
        query: filters.search,
    });

    const totalPages = Math.max(1, Math.ceil(total / LIMIT));

    // Synchronize filters and search with the URL.
    useEffect(() => {
        const params = new URLSearchParams();

        if (filters.category) {
            params.set("category", filters.category);
        }

        if (filters.page > 1) {
            params.set("page", filters.page);
        }

        if (filters.search) {
            params.set("search", filters.search);
        }

        const query = params.toString();

        window.history.replaceState(
            null,
            "",
            query ? `?${query}` : window.location.pathname
        );
    }, [filters]);

    // Support browser back and forward navigation.
    useEffect(() => {
        function handlePopState() {
            const urlState = getUrlState();

            setFilters(urlState);
            setSearchInput(urlState.search);
        }

        window.addEventListener("popstate", handlePopState);

        return () => {
            window.removeEventListener("popstate", handlePopState);
        };
    }, []);

    // Handle category selection.
    function handleCategoryChange(category) {
        setFilters((current) => ({
            ...current,
            category,
            search: "",
            page: 1,
        }));

        setSearchInput("");
    }

    // Handle product search.
    function handleSearch(event) {
        event.preventDefault();

        setFilters((current) => ({
            ...current,
            category: "",
            search: searchInput.trim(),
            page: 1,
        }));
    }

    // Clear search.
    function handleClearSearch() {
        setSearchInput("");

        setFilters((current) => ({
            ...current,
            search: "",
            page: 1,
        }));
    }

    // Handle pagination.
    function handlePageChange(newPage) {
        setFilters((current) => ({
            ...current,
            page: newPage,
        }));
    }

    return (
        <div className="min-h-screen bg-[#faf9f6]">
            <Navbar />

            {/* Hero */}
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

            {/* Products */}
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

                    <p className="mt-3 text-stone-500">
                        Discover products selected for you.
                    </p>
                </div>

                {/* Search */}
                <form
                    onSubmit={handleSearch}
                    className="mb-8 flex flex-col gap-3 sm:flex-row"
                >
                    <input
                        type="search"
                        value={searchInput}
                        onChange={(event) =>
                            setSearchInput(event.target.value)
                        }
                        placeholder="Search for products..."
                        className="w-full rounded-full border border-stone-300 bg-white px-6 py-3 text-sm outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                    />

                    <button
                        type="submit"
                        className="rounded-full bg-stone-900 px-8 py-3 text-sm font-semibold text-white transition hover:bg-amber-700"
                    >
                        Search
                    </button>

                    {filters.search && (
                        <button
                            type="button"
                            onClick={handleClearSearch}
                            className="rounded-full border border-stone-300 px-6 py-3 text-sm font-semibold text-stone-600 transition hover:bg-stone-100"
                        >
                            Clear
                        </button>
                    )}
                </form>

                {/* Category filters */}
                <div className="mb-8 flex flex-wrap gap-3">
                    <button
                        onClick={() => handleCategoryChange("")}
                        className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${!filters.category
                                ? "bg-stone-900 text-white"
                                : "border border-stone-300 bg-white text-stone-600 hover:border-amber-500"
                            }`}
                    >
                        All Products
                    </button>

                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => handleCategoryChange(category)}
                            className={`rounded-full px-5 py-2.5 text-sm font-semibold capitalize transition ${filters.category === category
                                    ? "bg-stone-900 text-white"
                                    : "border border-stone-300 bg-white text-stone-600 hover:border-amber-500"
                                }`}
                        >
                            {category.replaceAll("-", " ")}
                        </button>
                    ))}
                </div>

                {/* Loading */}
                {loading && <Loading />}

                {/* Error */}
                {error && (
                    <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
                        <p className="font-semibold text-red-700">
                            Unable to load products.
                        </p>

                        <p className="mt-2 text-sm text-red-600">
                            {error}
                        </p>
                    </div>
                )}

                {/* Product results */}
                {!loading && !error && (
                    <>
                        <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                            <p className="text-sm text-stone-500">
                                Showing {products.length} of {total} products
                            </p>

                            <p className="text-sm font-medium text-stone-600">
                                Page {filters.page} of {totalPages}
                            </p>
                        </div>

                        {products.length === 0 ? (
                            <div className="rounded-2xl border border-stone-200 bg-white px-6 py-16 text-center">
                                <h3 className="text-xl font-bold text-stone-800">
                                    No products found
                                </h3>

                                <p className="mt-2 text-sm text-stone-500">
                                    Try another search or choose a different category.
                                </p>

                                <button
                                    onClick={() => {
                                        handleClearSearch();
                                        handleCategoryChange("");
                                    }}
                                    className="mt-6 rounded-full bg-stone-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-amber-700"
                                >
                                    View All Products
                                </button>
                            </div>
                        ) : (
                            <ProductGrid products={products} />
                        )}

                        {/* Pagination */}
                        {totalPages > 1 && (
                            <div className="mt-12 flex items-center justify-center gap-4">
                                <button
                                    onClick={() =>
                                        handlePageChange(filters.page - 1)
                                    }
                                    disabled={filters.page === 1}
                                    className="rounded-full border border-stone-300 px-6 py-3 text-sm font-semibold text-stone-700 transition hover:bg-stone-900 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                    ← Previous
                                </button>

                                <span className="text-sm font-semibold text-stone-700">
                                    {filters.page} / {totalPages}
                                </span>

                                <button
                                    onClick={() =>
                                        handlePageChange(filters.page + 1)
                                    }
                                    disabled={filters.page >= totalPages}
                                    className="rounded-full border border-stone-300 px-6 py-3 text-sm font-semibold text-stone-700 transition hover:bg-stone-900 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                    Next →
                                </button>
                            </div>
                        )}
                    </>
                )}
            </section>

            {/* Footer */}
            <footer
                id="about"
                className="bg-stone-900 px-5 py-10 text-center text-stone-300"
            >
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
