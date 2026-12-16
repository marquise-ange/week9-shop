
function EmptyState({
    title,
    message,
    actionLabel,
    onAction,
    type = "empty",
}) {
    const icons = {
        empty: "📦",
        search: "🔍",
        done: "🎉",
    };

    return (
        <div
            role="status"
            className="flex flex-col items-center justify-center rounded-2xl border border-stone-200 bg-white px-6 py-16 text-center"
        >
            <div
                aria-hidden="true"
                className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-amber-50 text-3xl"
            >
                {icons[type]}
            </div>

            <h3 className="text-xl font-bold text-stone-900">
                {title}
            </h3>

            <p className="mt-2 max-w-md text-sm text-stone-500">
                {message}
            </p>

            {actionLabel && onAction && (
                <button
                    type="button"
                    onClick={onAction}
                    className="mt-6 rounded-full bg-stone-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-amber-700"
                >
                    {actionLabel}
                </button>
            )}
        </div>
    );
}

export default EmptyState;
