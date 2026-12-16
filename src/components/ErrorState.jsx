
function ErrorState({
    title = "Something went wrong",
    message = "We couldn't load the products. Please try again.",
    onRetry,
}) {
    return (
        <div
            role="alert"
            className="flex flex-col items-center justify-center rounded-2xl border border-red-200 bg-red-50 px-6 py-10 text-center"
        >
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-100 text-2xl">
                !
            </div>

            <h2 className="mb-2 text-lg font-bold text-red-900">
                {title}
            </h2>

            <p className="mb-6 max-w-md text-sm text-red-700">
                {message}
            </p>

            {onRetry && (
                <button
                    type="button"
                    onClick={onRetry}
                    className="rounded-xl bg-red-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-red-800 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
                >
                    Try again
                </button>
            )}
        </div>
    );
}

export default ErrorState;
