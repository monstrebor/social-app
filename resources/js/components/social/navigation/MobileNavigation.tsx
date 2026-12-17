import { Link, router } from '@inertiajs/react';

export default function MobileNavigation() {
    const handleLogout = () => {
        router.post('/logout');
    };

    return (
        <nav className="sticky top-16 z-20 border-b border-gray-200 bg-white px-2 py-2 lg:hidden">
            <div className="mx-auto flex max-w-[1500px] items-center gap-1 overflow-x-auto">
                <Link
                    href="/home"
                    className="shrink-0 rounded-lg bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-700"
                >
                    ⌂ Home
                </Link>

                <Link
                    href="/profile"
                    className="shrink-0 rounded-lg px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100"
                >
                    ◎ Profile
                </Link>

                <a
                    href="#explore"
                    className="shrink-0 rounded-lg px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100"
                >
                    ⌕ Explore
                </a>

                <a
                    href="#notifications"
                    className="shrink-0 rounded-lg px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100"
                >
                    ♡ Notifications
                </a>

                <button
                    type="button"
                    onClick={handleLogout}
                    className="shrink-0 rounded-lg px-4 py-2 text-sm font-medium text-red-500 hover:bg-red-50"
                >
                    ↪ Logout
                </button>
            </div>
        </nav>
    );
}
