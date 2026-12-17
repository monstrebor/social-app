import { Link } from '@inertiajs/react';

export default function ProfileNavbar() {
    return (
        <header className="sticky top-0 z-50 border-b border-gray-200 bg-white shadow-sm">
            <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-3 px-4 py-3">
                <Link
                    href="/home"
                    className="shrink-0 text-xl font-extrabold tracking-tight text-blue-600 sm:text-2xl"
                >
                    Social-App
                </Link>

                <Link
                    href="/home"
                    className="rounded-full bg-gray-100 px-3 py-2 text-xs font-semibold transition hover:bg-gray-200 sm:px-5 sm:text-sm"
                >
                    ← Back to Home
                </Link>
            </div>
        </header>
    );
}
