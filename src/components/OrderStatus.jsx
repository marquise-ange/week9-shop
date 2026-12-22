import { useState } from "react";
import { useQuery } from "@tanstack/react-query";

const ORDER_ID = "ORD-1024";

const statuses = [
    "Processing",
    "Packed",
    "Shipped",
    "Out for Delivery",
    "Delivered",
];

function OrderStatus() {
    const [startedAt] = useState(() => Date.now());

    const {
        data: order,
        isPending,
        isError,
        error,
        refetch,
    } = useQuery({
        queryKey: ["order-status", ORDER_ID, startedAt],

        // Simulated order-status API
        queryFn: async () => {
            await new Promise((resolve) =>
                setTimeout(resolve, 500)
            );

            const elapsed = Math.floor(
                (Date.now() - startedAt) / 5000
            );

            const index = Math.min(
                elapsed,
                statuses.length - 1
            );

            return {
                id: ORDER_ID,
                status: statuses[index],
                updatedAt: new Date().toLocaleTimeString(),
            };
        },

        // Poll every 5 seconds until delivered
        refetchInterval: (query) =>
            query.state.data?.status === "Delivered"
                ? false
                : 5000,

        // Stop polling when the tab is in the background
        refetchIntervalInBackground: false,

        staleTime: 0,
        retry: 1,
    });

    if (isPending) {
        return (
            <div className="rounded-2xl border border-stone-200 bg-white p-6">
                <p className="text-stone-500">
                    Loading order status...
                </p>
            </div>
        );
    }

    if (isError) {
        return (
            <div className="rounded-2xl border border-red-200 bg-white p-6">
                <p className="text-red-600">
                    {error.message}
                </p>

                <button
                    onClick={() => refetch()}
                    className="mt-3 rounded-lg bg-stone-900 px-4 py-2 text-white"
                >
                    Try again
                </button>
            </div>
        );
    }

    const currentStep = statuses.indexOf(order.status);
    const isDelivered = order.status === "Delivered";

    return (
        <section className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <p className="text-sm text-stone-500">
                        Order tracking
                    </p>

                    <h2 className="mt-1 text-xl font-bold text-stone-900">
                        {order.id}
                    </h2>
                </div>

                <span className="rounded-full bg-amber-100 px-3 py-1 text-sm font-medium text-amber-800">
                    {order.status}
                </span>
            </div>

            <div className="mt-6 space-y-4">
                {statuses.map((status, index) => {
                    const completed = index <= currentStep;

                    return (
                        <div
                            key={status}
                            className="flex items-center gap-3"
                        >
                            <div
                                className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${completed
                                        ? "bg-amber-500 text-white"
                                        : "bg-stone-100 text-stone-400"
                                    }`}
                            >
                                {completed ? "✓" : index + 1}
                            </div>

                            <p
                                className={`text-sm ${completed
                                        ? "font-semibold text-stone-900"
                                        : "text-stone-400"
                                    }`}
                            >
                                {status}
                            </p>
                        </div>
                    );
                })}
            </div>

            <div className="mt-6 border-t border-stone-100 pt-4">
                <p className="text-xs text-stone-500">
                    Last updated: {order.updatedAt}
                </p>

                <p className="mt-2 text-sm text-stone-600">
                    {isDelivered
                        ? "Your order has been delivered!"
                        : "Order status updates automatically every 5 seconds."}
                </p>
            </div>
        </section>
    );
}

export default OrderStatus;