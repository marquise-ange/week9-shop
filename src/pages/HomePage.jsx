
import { useEffect, useState } from "react";

import {
    useShopData,
    productKeys,
} from "../hooks/useShopData";

import { useProduct } from "../hooks/useProduct";
import { useRelatedProducts } from "../hooks/useRelatedProducts";

import {
    useMutation,
    useQueryClient,
} from "@tanstack/react-query";

import { useDelayedFlag } from "../hooks/useDelayedFlag";

import ReviewsSection from "../components/ReviewsSection";
import OrderStatus from "../components/OrderStatus";
import EmptyState from "../components/EmptyState";
import Navbar from "../components/Navbar";
import ProductGrid from "../components/ProductGrid";
import ProductGridSkeleton from "../components/ProductGridSkeleton";
import ProductDetailsSkeleton from "../components/ProductDetailsSkeleton";
import ErrorState from "../components/ErrorState";
import Pagination from "../components/Pagination";

import {
    createProduct,
    deleteProduct,
    fetchProducts,
    fetchProductsByCategory,
    searchProducts,
} from "../api/products";

import {
    saveFavoriteStatus,
    withFavoriteStatusList,
} from "../lib/favorites";

const LIMIT = 12;

const initialForm = {
    title: "",
    price: "",
    category: "",
    description: "",
    thumbnail: "",
};

// Read filter values from URL
function getUrlState() {
    const params = new URLSearchParams(window.location.search);

    const page = Number(params.get("page")) || 1;

    return {
        category: params.get("category") || "",
        page:
            Number.isInteger(page) && page > 0
                ? page
                : 1,
        search: params.get("search") || "",
    };
}

function HomePage() {
    const queryClient = useQueryClient();

    const [filters, setFilters] = useState(getUrlState);

    const [searchInput, setSearchInput] = useState(
        () => getUrlState().search
    );

    const [formData, setFormData] = useState(initialForm);
    const [showForm, setShowForm] = useState(false);

    const [selectedProductId, setSelectedProductId] =
        useState(null);

    const [mutationMessage, setMutationMessage] = useState("");
    const [mutationError, setMutationError] = useState("");

    // Scroll to product details when a product is selected
    useEffect(() => {
        if (selectedProductId === null) return;

        document
            .getElementById("product-details")
            ?.scrollIntoView({
                behavior: "smooth",
                block: "start",
            });
    }, [selectedProductId]);

    // Fetch products and categories
    const {
        products,
        categories,
        total,
        loading,
        isRefreshing,
        isPlaceholderData,
        error,
        refetch,
    } = useShopData({
        category: filters.category,
        page: filters.page,
        query: filters.search,
    });

    // Fetch selected product
    const productQuery = useProduct(selectedProductId);

    const selectedProduct = productQuery.data;

    // Fetch related products
    const relatedProductsQuery = useRelatedProducts(
        selectedProduct?.category
    );

    const relatedProducts = (
        relatedProductsQuery.data?.products ?? []
    ).filter(
        (product) => product.id !== selectedProductId
    );

    // Select a product
    function handleViewProduct(productId) {
        setSelectedProductId(productId);

        setMutationMessage("");
        setMutationError("");
    }

    // Close product details
    function handleCloseDetails() {
        setSelectedProductId(null);
    }

    // Add product mutation
    const addProductMutation = useMutation({
        mutationFn: createProduct,

        onSuccess: (createdProduct) => {
            const allProductsKey = productKeys.list({
                category: "",
                page: 1,
                query: "",
            });

            queryClient.setQueryData(
                allProductsKey,
                (current) => {
                    const product = {
                        ...createdProduct,
                        isFavorite: false,
                    };

                    if (!current) {
                        return {
                            products: [product],
                            total: 1,
                            skip: 0,
                            limit: LIMIT,
                        };
                    }

                    return {
                        ...current,
                        products: [
                            product,
                            ...current.products,
                        ],
                        total: current.total + 1,
                    };
                }
            );

            setFilters({
                category: "",
                page: 1,
                search: "",
            });

            setSearchInput("");
            setFormData(initialForm);
            setShowForm(false);

            setMutationMessage(
                "Product added successfully!"
            );
        },

        onError: (err) => {
            setMutationError(
                err.message ||
                "Unable to add product. Please try again."
            );
        },
    });

    // Delete product mutation with optimistic updates
    const deleteProductMutation = useMutation({
        mutationFn: deleteProduct,

        onMutate: async (productId) => {
            const queryKey = productKeys.list({
                category: filters.category,
                page: filters.page,
                query: filters.search.trim(),
            });

            await queryClient.cancelQueries({
                queryKey,
            });

            const previousData =
                queryClient.getQueryData(queryKey);

            queryClient.setQueryData(
                queryKey,
                (current) => {
                    if (!current) return current;

                    const exists = current.products.some(
                        (product) => product.id === productId
                    );

                    if (!exists) return current;

                    return {
                        ...current,

                        products: current.products.filter(
                            (product) => product.id !== productId
                        ),

                        total: Math.max(
                            0,
                            current.total - 1
                        ),
                    };
                }
            );

            return {
                previousData,
                queryKey,
            };
        },

        onError: (err, productId, context) => {
            if (context?.previousData !== undefined) {
                queryClient.setQueryData(
                    context.queryKey,
                    context.previousData
                );
            }

            setMutationError(
                err.message ||
                "Unable to delete product. The product was restored."
            );
        },

        onSuccess: (_, productId) => {
            if (selectedProductId === productId) {
                setSelectedProductId(null);
            }

            setMutationMessage(
                "Product deleted successfully!"
            );
        },
    });

    // Favourite mutation with optimistic updates
    const favoriteMutation = useMutation({
        mutationFn: async ({ productId, isFavorite }) => {
            if (!navigator.onLine) {
                throw new Error(
                    "You are offline. Please try again."
                );
            }

            saveFavoriteStatus(productId, isFavorite);

            return { productId, isFavorite };
        },

        onMutate: async ({ productId, isFavorite }) => {
            await Promise.all([
                queryClient.cancelQueries({
                    queryKey: productKeys.lists(),
                }),

                queryClient.cancelQueries({
                    queryKey: productKeys.details(),
                }),
            ]);

            const previousLists =
                queryClient.getQueriesData({
                    queryKey: productKeys.lists(),
                });

            const previousDetails =
                queryClient.getQueriesData({
                    queryKey: productKeys.details(),
                });

            queryClient.setQueriesData(
                {
                    queryKey: productKeys.lists(),
                },

                (current) => {
                    if (!current?.products) return current;

                    return {
                        ...current,

                        products: current.products.map(
                            (product) =>
                                product.id === productId
                                    ? {
                                        ...product,
                                        isFavorite,
                                    }
                                    : product
                        ),
                    };
                }
            );

            queryClient.setQueriesData(
                {
                    queryKey: productKeys.details(),
                },

                (current) => {
                    if (
                        !current ||
                        current.id !== productId
                    ) {
                        return current;
                    }

                    return {
                        ...current,
                        isFavorite,
                    };
                }
            );

            return {
                previousLists,
                previousDetails,
            };
        },

        onError: (err, variables, context) => {
            context?.previousLists?.forEach(
                ([key, data]) => {
                    queryClient.setQueryData(key, data);
                }
            );

            context?.previousDetails?.forEach(
                ([key, data]) => {
                    queryClient.setQueryData(key, data);
                }
            );

            setMutationError(
                err.message ||
                "Unable to update favourite."
            );
        },

        onSuccess: () => {
            setMutationMessage(
                "Favourite updated successfully!"
            );

            setMutationError("");
        },

        onSettled: () => {
            queryClient.invalidateQueries({
                queryKey: productKeys.lists(),
            });

            queryClient.invalidateQueries({
                queryKey: productKeys.details(),
            });
        },
    });

    // Toggle favourite status
    function handleToggleFavorite(productId) {
        const product = products.find(
            (item) => item.id === productId
        );

        if (!product) return;

        setMutationMessage("");
        setMutationError("");

        favoriteMutation.mutate({
            productId,
            isFavorite: !product.isFavorite,
        });
    }

    // Initial loading indicator
    const showLoading = useDelayedFlag(loading, 300);

    const totalPages = Math.max(
        1,
        Math.ceil(total / LIMIT)
    );

    // Keep page within valid range if results change
    useEffect(() => {
        if (
            !loading &&
            !isPlaceholderData &&
            filters.page > totalPages
        ) {
            setFilters((current) => ({
                ...current,
                page: totalPages,
            }));
        }
    }, [
        loading,
        isPlaceholderData,
        filters.page,
        totalPages,
    ]);

    // Synchronize filters with URL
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

        const nextUrl = query
            ? `${window.location.pathname}?${query}`
            : window.location.pathname;

        const currentUrl =
            `${window.location.pathname}${window.location.search}`;

        if (currentUrl !== nextUrl) {
            window.history.replaceState(
                null,
                "",
                nextUrl
            );
        }
    }, [filters]);

    // Browser back and forward navigation
    useEffect(() => {
        function handlePopState() {
            const urlState = getUrlState();

            setFilters(urlState);
            setSearchInput(urlState.search);
        }

        window.addEventListener(
            "popstate",
            handlePopState
        );

        return () => {
            window.removeEventListener(
                "popstate",
                handlePopState
            );
        };
    }, []);

    // Prefetch next page
    useEffect(() => {
        if (
            loading ||
            isPlaceholderData ||
            filters.page >= totalPages
        ) {
            return;
        }

        const nextPage = filters.page + 1;

        const nextFilters = {
            category: filters.category,
            page: nextPage,
            query: filters.search.trim(),
        };

        const skip = (nextPage - 1) * LIMIT;

        queryClient.prefetchQuery({
            queryKey: productKeys.list(nextFilters),

            queryFn: async ({ signal }) => {
                let data;

                if (nextFilters.query) {
                    data = await searchProducts(
                        nextFilters.query,
                        {
                            limit: LIMIT,
                            skip,
                            signal,
                        }
                    );
                } else if (nextFilters.category) {
                    data = await fetchProductsByCategory(
                        nextFilters.category,
                        {
                            limit: LIMIT,
                            skip,
                            signal,
                        }
                    );
                } else {
                    data = await fetchProducts({
                        limit: LIMIT,
                        skip,
                        signal,
                    });
                }

                return withFavoriteStatusList(data);
            },
        });
    }, [
        filters.page,
        filters.category,
        filters.search,
        totalPages,
        loading,
        isPlaceholderData,
        queryClient,
    ]);

    // Handle category selection
    function handleCategoryChange(category) {
        setFilters((current) => ({
            ...current,
            category,
            search: "",
            page: 1,
        }));

        setSearchInput("");
    }

    // Handle search
    function handleSearch(event) {
        event.preventDefault();

        setFilters((current) => ({
            ...current,
            category: "",
            search: searchInput.trim(),
            page: 1,
        }));
    }

    // Clear search
    function handleClearSearch() {
        setSearchInput("");

        setFilters((current) => ({
            ...current,
            search: "",
            page: 1,
        }));
    }

    // Change page and scroll to products
    function handlePageChange(newPage) {
        if (
            newPage < 1 ||
            newPage > totalPages ||
            newPage === filters.page
        ) {
            return;
        }

        setFilters((current) => ({
            ...current,
            page: newPage,
        }));

        document
            .getElementById("products")
            ?.scrollIntoView({
                behavior: "smooth",
                block: "start",
            });
    }

    // Handle form input changes
    function handleFormChange(event) {
        const { name, value } = event.target;

        setFormData((current) => ({
            ...current,
            [name]: value,
        }));
    }

    // Add product
    function handleAddProduct(event) {
        event.preventDefault();

        setMutationMessage("");
        setMutationError("");

        const newProduct = {
            title: formData.title.trim(),
            price: Number(formData.price),
            category: formData.category,
            description: formData.description.trim(),

            ...(formData.thumbnail.trim() && {
                thumbnail: formData.thumbnail.trim(),
            }),
        };

        addProductMutation.mutate(newProduct);
    }

    // Delete product
    function handleDeleteProduct(productId) {
        setMutationMessage("");
        setMutationError("");

        deleteProductMutation.mutate(productId);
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

            {/* Product Details */}
            {selectedProductId !== null && (
                <section
                    id="product-details"
                    className="mx-auto max-w-7xl scroll-mt-6 px-5 pb-16 lg:px-8"
                >
                    <button
                        type="button"
                        onClick={handleCloseDetails}
                        className="mb-8 rounded-full border border-stone-300 bg-white px-6 py-3 text-sm font-semibold text-stone-700 transition hover:bg-stone-900 hover:text-white"
                    >
                        ← Back to Products
                    </button>

                    {productQuery.isPending && (
                        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm md:p-10">
                            <ProductDetailsSkeleton />
                        </div>
                    )}

                    {productQuery.isError && (
                        <ErrorState
                            title="Unable to load product"
                            message={productQuery.error.message}
                            onRetry={productQuery.refetch}
                        />
                    )}

                    {selectedProduct && (
                        <>
                            <div className="grid gap-10 rounded-3xl border border-stone-200 bg-white p-6 shadow-sm md:grid-cols-2 md:p-10">
                                <div className="flex min-h-80 items-center justify-center rounded-2xl bg-stone-100 p-8">
                                    <img
                                        src={selectedProduct.thumbnail}
                                        alt={selectedProduct.title}
                                        className="max-h-96 w-full object-contain"
                                    />
                                </div>

                                <div className="flex flex-col justify-center">
                                    <span className="mb-4 w-fit rounded-full bg-amber-100 px-4 py-2 text-xs font-bold uppercase tracking-wider text-amber-800">
                                        {selectedProduct.category}
                                    </span>

                                    <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-stone-400">
                                        {selectedProduct.brand || "MINISHOP"}
                                    </p>

                                    <h2 className="text-3xl font-black text-stone-900 sm:text-4xl">
                                        {selectedProduct.title}
                                    </h2>

                                    <p className="mt-5 leading-7 text-stone-600">
                                        {selectedProduct.description}
                                    </p>

                                    <p className="mt-6 text-3xl font-extrabold text-amber-600">
                                        ${Number(selectedProduct.price).toFixed(2)}
                                    </p>

                                    <p className="mt-3 text-sm text-stone-500">
                                        ★ {selectedProduct.rating ?? "New"} rating
                                    </p>
                                </div>
                            </div>

                            {/* Related Products */}
                            <div className="mt-14">
                                <div className="mb-7">
                                    <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-amber-700">
                                        You May Also Like
                                    </p>

                                    <h3 className="text-2xl font-black text-stone-900 sm:text-3xl">
                                        Related Products
                                    </h3>
                                </div>

                                {relatedProductsQuery.isPending && (
                                    <ProductGridSkeleton count={4} />
                                )}

                                {relatedProductsQuery.isError && (
                                    <ErrorState
                                        title="Unable to load related products"
                                        message={relatedProductsQuery.error.message}
                                        onRetry={relatedProductsQuery.refetch}
                                    />
                                )}

                                {relatedProductsQuery.isSuccess && (
                                    relatedProducts.length > 0 ? (
                                        <ProductGrid
                                            products={relatedProducts}
                                            onView={handleViewProduct}
                                        />
                                    ) : (
                                        <p className="text-stone-500">
                                            No other products found in this category.
                                        </p>
                                    )
                                )}
                            </div>
                        </>
                    )}
                </section>
            )}

            {/* Products */}
            <section
                id="products"
                className="mx-auto max-w-7xl px-5 pb-24 lg:px-8"
            >
                <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                    <div>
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

                    <button
                        type="button"
                        onClick={() => {
                            setShowForm((current) => !current);
                            setMutationError("");
                            setMutationMessage("");
                        }}
                        className="rounded-full bg-amber-400 px-7 py-3 font-bold text-stone-950 transition hover:bg-amber-300"
                    >
                        {showForm ? "Close Form" : "+ Add Product"}
                    </button>
                </div>

                {/* Mutation feedback */}
                {mutationMessage && (
                    <div
                        role="status"
                        aria-live="polite"
                        className="mb-6 rounded-xl border border-green-200 bg-green-50 p-4 text-sm font-medium text-green-700"
                    >
                        {mutationMessage}
                    </div>
                )}

                {mutationError && (
                    <div
                        role="alert"
                        className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700"
                    >
                        {mutationError}
                    </div>
                )}

                {/* Add Product Form */}
                {showForm && (
                    <form
                        onSubmit={handleAddProduct}
                        className="mb-10 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8"
                    >
                        <h3 className="mb-2 text-2xl font-bold text-stone-900">
                            Add a New Product
                        </h3>

                        <p className="mb-6 text-sm text-stone-500">
                            Enter the product details below.
                        </p>

                        <div className="grid gap-5 sm:grid-cols-2">
                            <div>
                                <label className="mb-2 block text-sm font-semibold text-stone-700">
                                    Product Name
                                </label>

                                <input
                                    type="text"
                                    name="title"
                                    value={formData.title}
                                    onChange={handleFormChange}
                                    placeholder="Enter product name"
                                    required
                                    className="w-full rounded-xl border border-stone-300 px-4 py-3 outline-none focus:border-amber-500"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-stone-700">
                                    Price ($)
                                </label>

                                <input
                                    type="number"
                                    name="price"
                                    value={formData.price}
                                    onChange={handleFormChange}
                                    placeholder="Enter price"
                                    min="0.01"
                                    step="0.01"
                                    required
                                    className="w-full rounded-xl border border-stone-300 px-4 py-3 outline-none focus:border-amber-500"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-stone-700">
                                    Category
                                </label>

                                <select
                                    name="category"
                                    value={formData.category}
                                    onChange={handleFormChange}
                                    required
                                    className="w-full rounded-xl border border-stone-300 bg-white px-4 py-3 capitalize outline-none focus:border-amber-500"
                                >
                                    <option value="">
                                        Select a category
                                    </option>

                                    {categories.map((category) => (
                                        <option key={category} value={category}>
                                            {category.replaceAll("-", " ")}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-stone-700">
                                    Product Image URL (Optional)
                                </label>

                                <input
                                    type="url"
                                    name="thumbnail"
                                    value={formData.thumbnail}
                                    onChange={handleFormChange}
                                    placeholder="https://example.com/image.jpg"
                                    className="w-full rounded-xl border border-stone-300 px-4 py-3 outline-none focus:border-amber-500"
                                />
                            </div>

                            <div className="sm:col-span-2">
                                <label className="mb-2 block text-sm font-semibold text-stone-700">
                                    Description
                                </label>

                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleFormChange}
                                    placeholder="Describe the product..."
                                    rows="4"
                                    required
                                    className="w-full rounded-xl border border-stone-300 px-4 py-3 outline-none focus:border-amber-500"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={addProductMutation.isPending}
                            className="mt-6 rounded-full bg-stone-900 px-8 py-3 font-semibold text-white transition hover:bg-amber-700 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {addProductMutation.isPending
                                ? "Adding Product..."
                                : "Save Product"}
                        </button>
                    </form>
                )}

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
                        type="button"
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
                            type="button"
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

                {/* Initial loading */}
                {showLoading && (
                    <ProductGridSkeleton count={8} />
                )}

                {/* Refreshing indicator */}
                {isRefreshing && (
                    <div
                        role="status"
                        aria-live="polite"
                        className="mb-5 flex items-center gap-3 rounded-xl border border-amber-200 bg-amber-50 px-5 py-3 text-sm font-medium text-amber-800"
                    >
                        <span
                            aria-hidden="true"
                            className="h-4 w-4 animate-spin rounded-full border-2 border-amber-600 border-t-transparent"
                        />
                        Updating products...
                    </div>
                )}

                {/* Error state */}
                {error && !loading && (
                    <ErrorState
                        title="Unable to load products"
                        message={error}
                        onRetry={refetch}
                    />
                )}

                {/* Product results */}
                {!loading && !error && (
                    <>
                        <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                            <p className="text-sm text-stone-500">
                                Showing{" "}
                                {total === 0
                                    ? 0
                                    : (filters.page - 1) * LIMIT + 1}
                                {"–"}
                                {Math.min(
                                    filters.page * LIMIT,
                                    total
                                )}{" "}
                                of {total} products
                            </p>

                            <p className="text-sm font-medium text-stone-600">
                                Page {filters.page} of {totalPages}
                            </p>
                        </div>

                        {products.length === 0 ? (
                            <EmptyState
                                type={filters.search ? "search" : "empty"}
                                title={
                                    filters.search
                                        ? "No products found"
                                        : "Your collection is empty"
                                }
                                message={
                                    filters.search
                                        ? "Try another search or choose a different category."
                                        : "There are no products to display yet. Add your first product to get started!"
                                }
                                actionLabel={
                                    filters.search
                                        ? "View All Products"
                                        : "Add First Product"
                                }
                                onAction={() => {
                                    if (filters.search) {
                                        setSearchInput("");

                                        setFilters({
                                            category: "",
                                            page: 1,
                                            search: "",
                                        });
                                    } else {
                                        setShowForm(true);
                                    }
                                }}
                            />
                        ) : (
                            <div
                                className={`transition-opacity duration-300 ${isPlaceholderData || isRefreshing
                                    ? "opacity-50"
                                    : "opacity-100"
                                    }`}
                                aria-busy={
                                    isPlaceholderData || isRefreshing
                                }
                            >
                                <ProductGrid
                                    products={products}
                                    onDelete={handleDeleteProduct}
                                    deleting={deleteProductMutation.isPending}
                                    onView={handleViewProduct}
                                    onToggleFavorite={handleToggleFavorite}
                                    favoritePending={favoriteMutation.isPending}
                                />
                            </div>
                        )}

                        {/* Numbered Pagination */}
                        <Pagination
                            page={filters.page}
                            totalPages={totalPages}
                            onPageChange={handlePageChange}
                            disabled={isPlaceholderData}
                        />
                    </>
                )}

                {/* Delete loading status */}
                {deleteProductMutation.isPending && (
                    <p
                        role="status"
                        aria-live="polite"
                        className="mt-5 text-center text-sm text-stone-500"
                    >
                        Processing product deletion...
                    </p>
                )}
            </section>

            {/* Order Status Polling */}
            <section className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
                <div className="mb-7">
                    <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-amber-700">
                        Live Updates
                    </p>

                    <h2 className="text-2xl font-black text-stone-900 sm:text-3xl">
                        Track Your Order
                    </h2>
                </div>

                <OrderStatus />
            </section>

            {/* Reviews */}
            <main className="mx-auto max-w-7xl px-5 py-8">
                <ReviewsSection />
            </main>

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
