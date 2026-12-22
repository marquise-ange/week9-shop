# TanStack Query Caching Strategy

## 1. Overview

This project uses TanStack Query to manage server state,
cache API responses, and reduce unnecessary network requests.

## 2. Cache Configuration

| Data | staleTime | gcTime |
|---|---:|---:|
| Products | 30 seconds | 10 minutes |
| Categories | 1 hour | 24 hours |
| Product Details | 5 minutes | 30 minutes |
| Related Products | 5 minutes | 30 minutes |

## 3. Automatic Refetching

The application supports:
- Refetching when a component mounts.
- Refetching when the browser window regains focus.
- Refetching when the network reconnects.
- Manual refetching through retry buttons.

## 4. Cache Seeding

Product details use initialData from existing product-list
queries when available.

initialDataUpdatedAt preserves the original cache timestamp.

## 5. Placeholder Data

keepPreviousData keeps the previous product results visible
while another page is loading.

## 6. Optimistic Updates

Deleting products updates the cache immediately.
If the request fails, the previous cache is restored.

Favourite updates also happen optimistically.

## 7. Polling

The OrderStatus component checks order progress every
5 seconds until the order is delivered.

Polling pauses when the browser tab is in the background.

## 8. Local Storage

Favourite product IDs are stored in localStorage so that
favourite selections survive page refreshes.

## 9. Important Distinction

staleTime determines how long cached data is considered fresh.

gcTime determines how long inactive cached data remains
in memory before garbage collection.


## 10. HTTP Cache Verification

Using Chrome DevTools Network tab, a request returned
HTTP status 304 Not Modified.

This means the browser had a cached response and the server
confirmed that the resource had not changed.

The browser reused the cached response body instead of
downloading the resource again.

This demonstrates HTTP conditional caching using validators
such as ETag or Last-Modified.

TanStack Query caching and HTTP caching work independently.