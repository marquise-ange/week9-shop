
import { useState } from "react";

function Reviews() {
    const [crash, setCrash] = useState(false);

    if (crash) {
        throw new Error("Reviews widget crashed intentionally!");
    }

    return (
        <section className="mt-10 rounded-2xl border border-stone-200 bg-white p-6">
            <h2 className="mb-3 text-xl font-bold text-stone-900">
                Customer Reviews
            </h2>

            <p className="mb-5 text-sm text-stone-600">
                See what our customers think about our products.
            </p>

            <label className="flex items-center gap-3 text-sm text-stone-700">
                <input
                    type="checkbox"
                    checked={crash}
                    onChange={(event) => setCrash(event.target.checked)}
                    className="h-4 w-4 accent-red-600"
                />
                Intentionally crash the Reviews widget (testing)
            </label>

            <div className="mt-5 rounded-xl bg-stone-50 p-4">
                <p className="font-semibold text-stone-800">
                    Great shopping experience!
                </p>
                <p className="mt-1 text-sm text-stone-600">
                    Good products and easy shopping.
                </p>
            </div>
        </section>
    );
}

export default Reviews;
