
import { ErrorBoundary } from "react-error-boundary";
import HomePage from "./pages/HomePage";
import ErrorState from "./components/ErrorState";

function App() {
  return (
    <ErrorBoundary
      FallbackComponent={({ error, resetErrorBoundary }) => (
        <div className="min-h-screen flex items-center justify-center p-6">
          <div className="w-full max-w-xl">
            <ErrorState
              title="Application Error"
              message={error.message || "Something went wrong."}
              onRetry={resetErrorBoundary}
            />
          </div>
        </div>
      )}
    >
      <HomePage />
    </ErrorBoundary>
  );
}

export default App;
