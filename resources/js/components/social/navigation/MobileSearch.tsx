export default function MobileSearch() {
    return (
        <div className="border-b border-gray-200 bg-white px-3 py-3 md:hidden">
            <div className="flex items-center gap-3 rounded-xl bg-gray-100 px-4 py-2.5">
                <span className="text-gray-400">⌕</span>

                <input
                    type="text"
                    placeholder="Search Social-App..."
                    className="w-full border-0 bg-transparent text-sm outline-none placeholder:text-gray-400 focus:ring-0"
                />
            </div>
        </div>
    );
}
