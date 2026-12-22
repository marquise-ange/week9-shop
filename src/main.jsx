import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import {
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";

import {
  ReactQueryDevtools,
} from "@tanstack/react-query-devtools";

import "./index.css";
import App from "./App.jsx";

import { cacheTimes } from "./lib/queryConfig";

// Create one shared QueryClient
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      ...cacheTimes.products,

      retry: 2,

      refetchOnMount: true,

      refetchOnWindowFocus: true,

      refetchOnReconnect: true,
    },
  },
});

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />

      <ReactQueryDevtools
        initialIsOpen={false}
      />
    </QueryClientProvider>
  </StrictMode>
);