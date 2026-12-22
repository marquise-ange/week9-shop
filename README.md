# MiniShop – Data Layer Reflection
**Course:** Advanced Frontend Web Development  
**Topic:** Data Fetching Libraries – TanStack Query and SWR  
**Project:** MiniShop

## 1. Project Overview

MiniShop is a React-based shopping application that retrieves product information from the DummyJSON API.

The application uses Axios for HTTP requests, reusable API services, custom React hooks, and React components to display and manage product data.

The data layer was initially implemented using React hooks such as `useEffect` and `useState`. It was later migrated to TanStack Query to improve server-state management, caching, and data synchronization.

## 2. Why Axios?

Axios is used to communicate with the DummyJSON API.

Instead of writing HTTP request logic inside individual components, I created a reusable Axios instance in `src/api/client.js`.

This provides:

- A shared base URL.
- Request and response interceptors.
- Centralized error logging.
- Reusable configuration for API requests.

Using a centralized Axios instance makes the application easier to maintain and keeps API communication separate from the user interface.

## 3. Service Layer

The API services are organized in `src/api/products.js`.

The services include:

- `fetchProducts()` – retrieves a list of products.
- `fetchProduct()` – retrieves an individual product.
- `fetchCategories()` – retrieves available product categories.
- `fetchProductsByCategory()` – retrieves products belonging to a selected category.
- `searchProducts()` – searches for products.
- `createProduct()` – sends a POST request to create a product.
- `deleteProduct()` – sends a DELETE request to remove a product.

Separating API services from UI components improves code organization, reusability, and maintainability.

## 4. Custom Hooks and Original Data-Fetching Approach

Initially, custom hooks were used to separate data-fetching logic from presentation.

The original implementation relied on `useEffect` and `useState` to manage:

- API requests.
- Product and category data.
- Loading states.
- Error states.
- Request cancellation.

An `AbortController` was used to cancel outdated requests and prevent unnecessary work when an effect was cleaned up.

Although this approach worked, it required manually managing the entire data-fetching lifecycle.

## 5. Parallel Data Loading

The homepage requires both product data and category data.

In the original implementation, `Promise.all()` allowed both requests to execute concurrently.

Example:

```js
const [productData, categoryData] = await Promise.all([
    productRequest,
    fetchCategories({ signal: controller.signal }),
]);
```

Both requests start without waiting for one another to finish.

After migrating to TanStack Query, separate `useQuery` calls allow product and category queries to run in parallel automatically.

This improves the loading experience and reduces unnecessary waiting time.

## 6. URL Synchronization

The application synchronizes search, category filters, and pagination with URL query parameters.

Examples:

- `?category=beauty`
- `?page=2`
- `?search=phone`

This allows users to refresh the page while preserving their current filters and search parameters.

The application also listens for browser back and forward navigation using the `popstate` event.

## 7. Product Mutations

The application supports creating and deleting products through API mutations.

### 7.1 Creating Products

The Add Product form uses `createProduct()` through TanStack Query's `useMutation`.

After a successful request, the returned product is added to the product query cache using `setQueryData`.

This allows the interface to display the new product without requiring an unnecessary additional request.

### 7.2 Deleting Products

The application uses an optimistic update through `useMutation`.

The selected product is removed from the interface immediately, before waiting for the API response.

If the deletion request fails, the previous cached data is restored.

This provides a responsive user experience and demonstrates optimistic cache updates.

**DummyJSON limitation:** DummyJSON simulates product creation and deletion. These changes are not permanently stored on its server, so they may disappear after refreshing the application.

## 8. Limitations of Fetching with useEffect

Although `useEffect` is useful for fetching data, it has several limitations when managing server state.

1. It does not automatically cache API responses.
2. It does not automatically deduplicate identical requests.
3. It requires manual loading and error-state management.
4. It does not automatically retry failed requests.
5. It requires manual request cancellation and cleanup.
6. It does not automatically synchronize server data after mutations.

Libraries such as TanStack Query solve many of these problems by providing caching, background refetching, retries, request deduplication, and mutation management.

## 9. Migration to TanStack Query

The original data-fetching implementation was migrated to TanStack Query.

The migration included:

- Installing `@tanstack/react-query`.
- Configuring a shared `QueryClient`.
- Wrapping the application with `QueryClientProvider`.
- Integrating React Query Devtools.
- Replacing manual fetching logic with `useQuery`.
- Creating reusable custom query hooks.
- Implementing query keys for products, categories, and product details.
- Supporting product search, category filtering, and pagination through query keys.
- Implementing dependent queries using the `enabled` option.
- Managing product creation and deletion with `useMutation`.
- Updating cached data using `setQueryData`.
- Supporting loading, error, and refreshing states.
- Passing query signals to Axios requests for cancellation.

This migration reduced the amount of manual server-state management and made the application more maintainable.

## 10. Before and After: Data-Fetching Comparison

### 10.1 Before: Manual Data Fetching

The original implementation used:

- `useState` to store products, loading states, and errors.
- `useEffect` to trigger API requests.
- `Promise.all()` to load products and categories concurrently.
- `AbortController` to cancel outdated requests.
- Manual error handling and request cleanup.
- Custom logic to manage fetched data and refreshing states.

This approach required more manual code because the application had to manage the entire fetching lifecycle.

### 10.2 After: TanStack Query

The migrated implementation uses:

- `useQuery` to fetch and cache server data.
- `queryKey` to identify and organize cached data.
- `queryFn` to execute API requests.
- `isPending`, `isFetching`, and `isError` to manage request states.
- `useMutation` to handle product creation and deletion.
- `setQueryData` to update cached data.
- `enabled` to control dependent queries.
- `QueryClient` to share and manage the cache.
- Automatic request deduplication, retries, and background refetching.

TanStack Query simplifies server-state management by providing these features without requiring the application to implement them manually.

### 10.3 Code Comparison

| Feature | Original implementation | TanStack Query |
|---|---|---|
| Data fetching | `useEffect` | `useQuery` |
| Data storage | `useState` | Query cache |
| Initial loading | Manual state | `isPending` |
| Background fetching | Manual state | `isFetching` |
| Error handling | Manual try/catch | `isError` and `error` |
| Request cancellation | `AbortController` | Query signal |
| Caching | Manual implementation | Automatic |
| Request deduplication | Manual implementation | Automatic |
| Mutations | Manual API handlers | `useMutation` |
| Cache updates | Manual state updates | `setQueryData` |
| Refetching | Manual implementation | Automatic query management |

**Code-line comparison:** The exact number of lines before and after migration will be calculated from the original and migrated Git versions. Supporting logic and UI code should be excluded to ensure a fair comparison.

## 11. TanStack Query vs SWR

TanStack Query and SWR are popular React libraries for managing server state.

| Feature | TanStack Query | SWR |
|---|---|---|
| Maintained by | TanStack | Vercel |
| Query identification | Query keys, usually arrays | Usually strings or other keys |
| Data fetching | `useQuery` | `useSWR` |
| Mutations | `useMutation` | `useSWRMutation` and `mutate` |
| Cache management | `QueryClient` | Built-in cache |
| Invalidation | `invalidateQueries` | `mutate` |
| Pagination | `useQuery`, `useInfiniteQuery` | `useSWRInfinite` |
| Devtools | Official Devtools | Community tools |
| Main strength | Extensive server-state features | Lightweight and simple API |

### 11.1 Which One Did I Choose?

I chose TanStack Query because it provides powerful caching, query management, mutation handling, cache invalidation, and excellent Devtools.

SWR is also a good option, particularly for applications that need a lightweight data-fetching solution.

Both libraries solve server-state management problems, but TanStack Query provides the features required for this project's implementation.

## 12. Self-Check Questions and Answers

### 1. What is the difference between server state and client state? Give three examples of each.

**Server state** is data stored and managed by a remote server. The application retrieves a copy of this data through API requests.

Examples:
- Products.
- User profiles.
- Orders.

**Client state** is data managed locally by the application in the browser.

Examples:
- Dark or light theme.
- Open or closed modal.
- Form input values.

TanStack Query is designed for server state, while React state, Context, and Redux can manage client state.

### 2. What is a query key, and why must it include every variable the query function uses?

A query key is a unique identifier used by TanStack Query to organize and retrieve cached data.

Every variable that affects the returned data must be included in the query key.

Example:

```jsx
useQuery({
    queryKey: ["products", "detail", id],
    queryFn: ({ signal }) => fetchProduct(id, { signal }),
});
```

Including `id` ensures that different product requests have separate cache entries. When the ID changes, TanStack Query automatically fetches the correct product.

### 3. What is the difference between isPending and isFetching?

- `isPending` indicates that the query has not yet received successful data.
- `isFetching` indicates that a request is currently running, including background refetching.

`isLoading` represents the initial loading state when a query is both pending and fetching.

### 4. How do you stop a query from running until some data is available?

Use the `enabled` option.

Example:

```jsx
useQuery({
    queryKey: ["products", "related", category],
    queryFn: ({ signal }) =>
        fetchProductsByCategory(category, { signal }),
    enabled: Boolean(category),
});
```

The query waits until a valid category is available before executing.

### 5. What does invalidateQueries({ queryKey: ["products"] }) affect?

It marks queries whose keys start with `["products"]` as stale.

Active matching queries are normally refetched in the background.

For example, it can affect:
- Product lists.
- Category-specific product lists.
- Product details.

### 6. Why shouldn't you copy data from useQuery into useState?

Copying query data into `useState` creates two sources of truth.

The local state can become outdated when TanStack Query updates its cache.

It is better to use the query's `data` directly or use the `select` option when only part of the response is needed.

### 7. Name two differences between React Query and SWR.

1. TanStack Query uses `useQuery` and query keys, while SWR uses `useSWR` and commonly uses URL strings as keys.
2. TanStack Query provides `useMutation` and `invalidateQueries` for mutation and cache management, while SWR commonly uses `useSWRMutation` and `mutate`.

Both libraries support caching, automatic revalidation, and server-state management.

## 13. Conclusion

This project demonstrates how to organize and improve a React data layer using Axios, reusable API services, custom hooks, and TanStack Query.

Through the migration, I gained practical experience with query keys, query functions, caching, parallel requests, dependent queries, mutations, optimistic updates, and loading and error states.

I also learned the difference between server state and client state and explored how TanStack Query compares with SWR.

Overall, this project improved my understanding of modern React data fetching and provided practical experience in building more maintainable and reliable applications.