
# MiniShop – Data Layer Reflection

## 1. Project Overview

MiniShop is a React-based shopping application that retrieves product data from the DummyJSON API.

The application uses Axios for HTTP requests, custom React hooks for data fetching, and React components to display products.

## 2. Why Axios?

Axios is used to communicate with the DummyJSON API.

Instead of writing HTTP request logic inside every component, I created a reusable Axios instance in `src/api/client.js`.

This provides:
- A shared base URL.
- Request and response interceptors.
- Centralized error logging.
- A reusable configuration for API requests.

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

## 4. Custom Hooks

Custom hooks are used to separate data-fetching logic from presentation.

`useProducts()` retrieves products with support for categories and pagination.

`useProduct()` retrieves an individual product.

`useShopData()` loads products and categories for the homepage.

The hooks use `useEffect` and `useState` to manage requests, loading states, errors, and data.

An AbortController is used to cancel requests when a component's effect is cleaned up.

## 5. Parallel Data Loading

The homepage needs both product data and category data.

Instead of waiting for one request to finish before starting another, I used `Promise.all()`.

Example:

```js
const [productData, categoryData] = await Promise.all([
    productRequest,
    fetchCategories({ signal: controller.signal }),
]);
```

Both requests start without waiting for each other.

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

The Add Product form uses `createProduct()` inside its submit handler.

The returned product is added to the beginning of the displayed product list.

### Deleting Products

The application uses optimistic updates.

The product is removed from the interface immediately before waiting for the API response.

If the deletion request fails, the previous product list and product count are restored.

This provides a responsive user experience.

Note: DummyJSON simulates product creation and deletion. These changes are not permanently stored on its server.

## 8. Limitations of Fetching with useEffect

Although `useEffect` is useful for fetching data, it has several limitations.

1. It does not automatically cache API responses.
2. It does not automatically deduplicate identical requests.
3. It requires manual loading and error state management.
4. It does not automatically retry failed requests.
5. It requires manual cancellation and cleanup.
6. It does not automatically synchronize server data after mutations.

Libraries such as TanStack Query provide features like caching, background refetching, retries, request deduplication, and mutation management.

## 9. Conclusion

This project demonstrates how to organize a React data layer using Axios, custom hooks, parallel requests, URL synchronization, and API mutations.

The implementation separates API logic from presentation and makes the application easier to maintain and extend.
