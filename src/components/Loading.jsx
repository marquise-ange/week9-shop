
function Loading() {
    return (
        <div className="flex min-h-60 flex-col items-center justify-center gap-4">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-stone-200 border-t-amber-600" />

            <p className="text-sm font-medium text-stone-500">
                Loading products...
            </p>
        </div>
    );
}

export default Loading;
