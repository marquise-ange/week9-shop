# MiniShop – Data Layer Reflection

## 1. Project Overview

MiniShop is a React-based shopping application that retrieves product data from the DummyJSON API.

The application uses Axios for HTTP requests, custom React hooks for data fetching, and React components to display products.

The data layer was initially implemented using React hooks and later migrated to TanStack Query to improve server-state management.

## 2. Why Axios?

Axios is used to communicate with the DummyJSON API.

Instead of writing HTTP request logic inside every component, I created a reusable Axios instance in `src/api/client.js`.

This provides:
- A shared base URL.
- Request and response interceptors.
- Centralized error logging.
- Reusable configuration for API requests.

This makes the application easier to maintain.

## 3. Service Layer

The API services are organized in `src/api/products.js`.

The services include:

- `fetchProducts()` – retrieves products.
- `fetchProduct()` – retrieves one product.
- `fetchCategories()` – retrieves product categories.
- `fetchProductsByCategory()` – retrieves products from a selected category.
- `searchProducts()` – searches for products.
- `createProduct()` – sends a POST request to create a product.
- `deleteProduct()` – sends a DELETE request to remove a product.

Separating API services from UI components keeps the application organized.

## 4. Custom Hooks and Original Data Fetching Approach

Initially, custom hooks were used to separate data-fetching logic from presentation.

The original implementation used `useEffect` and `useState` to manage requests, loading states, errors, and data.

An `AbortController` was used to cancel requests when a component's effect was cleaned up.

This approach worked, but required manually managing several aspects of server-state management.

## 5. Parallel Data Loading

The homepage needs both product data and category data.

In the original implementation, `Promise.all()` allowed both requests to run concurrently.

Example:

```js
const [productData, categoryData] = await Promise.all([
    productRequest,
    fetchCategories({ signal: controller.signal }),
]);
```

Both requests start without waiting for each other.

After migrating to TanStack Query, separate `useQuery` calls allow the product and category queries to run in parallel automatically.

This reduces unnecessary waiting time and improves the loading experience.

## 6. URL Synchronization

The application synchronizes search, category filters, and pagination with URL query parameters.

Examples:

- `?category=beauty`
- `?page=2`
- `?search=phone`

This allows users to refresh the page while keeping their current filters.

The application also listens for browser back and forward navigation using the `popstate` event.

## 7. Product Mutations

The application supports creating and deleting products.

### Creating Products

The Add Product form uses `createProduct()` through TanStack Query's `useMutation`.

The returned product is added to the product query cache.

### Deleting Products

The application uses an optimistic update through `useMutation`.

The product is removed from the interface immediately before waiting for the API response.

If the deletion request fails, the previous cached data is restored.

This provides a responsive user experience.

**Note:** DummyJSON simulates product creation and deletion. These changes are not permanently stored on its server, so they may disappear after refreshing the application.

## 8. Limitations of Fetching with useEffect

Although `useEffect` is useful for fetching data, it has several limitations:

1. It does not automatically cache API responses.
2. It does not automatically deduplicate identical requests.
3. It requires manual loading and error state management.
4. It does not automatically retry failed requests.
5. It requires manual cancellation and cleanup.
6. It does not automatically synchronize server data after mutations.

Libraries such as TanStack Query provide features like caching, background refetching, retries, request deduplication, and mutation management.

## 9. Migration to TanStack Query

The original data-fetching implementation was migrated to TanStack Query.

The migration included:

- Installing `@tanstack/react-query`.
- Configuring a shared `QueryClient`.
- Wrapping the application with `QueryClientProvider`.
- Adding React Query Devtools.
- Replacing manual fetching logic with `useQuery`.
- Creating reusable query hooks.
- Implementing query keys for products, categories, and product details.
- Implementing dependent queries using `enabled`.
- Managing product creation and deletion with `useMutation`.
- Updating cached data using `setQueryData`.
- Supporting loading, error, and refreshing states.

## 10. Conclusion

This project demonstrates how to organize a React data layer using Axios, custom hooks, parallel requests, URL synchronization, and API mutations.

Migrating to TanStack Query improved server-state management by providing caching, automatic request deduplication, background refetching, retries, and mutation management.

The implementation separates API logic from presentation and makes the application easier to maintain and extend.