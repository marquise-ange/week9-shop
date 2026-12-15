
function Loading() {
    return (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 8 }).map((_, index) => (
                <div
                    key={index}
                    className="animate-pulse overflow-hidden rounded-2xl border border-stone-200 bg-white"
                >
                    <div className="h-64 bg-stone-200" />

                    <div className="space-y-4 p-5">
                        <div className="h-3 w-1/3 rounded bg-stone-200" />
                        <div className="h-5 w-3/4 rounded bg-stone-200" />
                        <div className="h-5 w-1/2 rounded bg-stone-200" />
                    </div>
                </div>
            ))}
        </div>
    );
}

export default Loading;
