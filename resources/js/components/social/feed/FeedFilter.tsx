export default function FeedFilter() {
    return (
        <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-bold">
                Your Feed
            </h2>

            <button
                type="button"
                className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs font-medium text-gray-600 hover:bg-gray-50"
            >
                Latest Posts ↓
            </button>
        </div>
    );
}
