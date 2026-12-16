
import { ErrorBoundary } from "react-error-boundary";
import Reviews from "./Reviews";
import ErrorState from "./ErrorState";

function ReviewsSection() {
    return (
        <ErrorBoundary
            FallbackComponent={({ error, resetErrorBoundary }) => (
                <div className="mt-10">
                    <ErrorState
                        title="Reviews unavailable"
                        message={error.message}
                        onRetry={resetErrorBoundary}
                    />
                </div>
            )}
        >
            <Reviews />
        </ErrorBoundary>
    );
}

export default ReviewsSection;
