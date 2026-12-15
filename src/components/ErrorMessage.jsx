
function ErrorMessage({ message }) {
    return (
        <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center">
            <h3 className="font-bold text-red-700">
                Something went wrong
            </h3>

            <p className="mt-2 text-sm text-red-600">
                {message || "Unable to load products. Please try again."}
            </p>
        </div>
    );
}

export default ErrorMessage;
