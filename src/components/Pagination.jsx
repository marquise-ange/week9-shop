
function getPageNumbers(current, total) {
    const pages = new Set([
        1,
        total,
        current - 1,
        current,
        current + 1,
    ]);

    const sorted = [...pages]
        .filter((page) => page >= 1 && page <= total)
        .sort((a, b) => a - b);

    const result = [];

    sorted.forEach((page, index) => {
        if (
            index > 0 &&
            page - sorted[index - 1] > 1
        ) {
            result.push("...");
        }

        result.push(page);
    });

    return result;
}

function Pagination({
    page,
    totalPages,
    onPageChange,
    disabled = false,
}) {
    if (totalPages <= 1) return null;

    const buttonStyle =
        "min-w-10 rounded-full border border-stone-300 px-3 py-2.5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-40";

    return (
        <nav
            aria-label="Pagination"
            className="mt-12 flex flex-wrap items-center justify-center gap-2"
        >
            <button
                type="button"
                onClick={() => onPageChange(page - 1)}
                disabled={page === 1 || disabled}
                aria-label="Previous page"
                className={`${buttonStyle} hover:bg-stone-900 hover:text-white`}
            >
                ←
            </button>

            {getPageNumbers(page, totalPages).map(
                (number, index) =>
                    number === "..." ? (
                        <span
                            key={`gap-${index}`}
                            className="px-2 text-stone-400"
                            aria-hidden="true"
                        >
                            ...
                        </span>
                    ) : (
                        <button
                            key={number}
                            type="button"
                            onClick={() => onPageChange(number)}
                            disabled={disabled}
                            aria-current={
                                number === page
                                    ? "page"
                                    : undefined
                            }
                            className={`${buttonStyle} ${number === page
                                    ? "border-stone-900 bg-stone-900 text-white"
                                    : "hover:bg-stone-900 hover:text-white"
                                }`}
                        >
                            {number}
                        </button>
                    )
            )}

            <button
                type="button"
                onClick={() => onPageChange(page + 1)}
                disabled={
                    page === totalPages || disabled
                }
                aria-label="Next page"
                className={`${buttonStyle} hover:bg-stone-900 hover:text-white`}
            >
                →
            </button>
        </nav>
    );
}

export default Pagination;
