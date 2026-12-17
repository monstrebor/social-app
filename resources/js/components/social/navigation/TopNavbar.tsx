import { Link } from '@inertiajs/react';

import Avatar from '@/components/social/Avatar';
import { getInitials } from '@/utils/social/utils';
import type { User } from '@/types/social/types';

interface TopNavbarProps {
    user: User;
}

export default function TopNavbar({ user }: TopNavbarProps) {
    const initials = getInitials(user.name);

    return (
        <header className="sticky top-0 z-30 border-b border-gray-200 bg-white">
            <div className="mx-auto flex h-16 max-w-[1500px] items-center justify-between gap-3 px-3 sm:px-6">
                {/* LOGO */}
                <Link
                    href="/home"
                    className="flex shrink-0 items-center gap-2 sm:gap-3"
                >
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-lg font-bold text-white sm:h-10 sm:w-10 sm:text-xl">
                        S
                    </div>

                    <span className="text-lg font-bold tracking-tight sm:text-xl">
                        Social<span className="text-indigo-600">App</span>
                    </span>
                </Link>

                {/* DESKTOP SEARCH */}
                <div className="hidden max-w-md flex-1 px-4 md:block lg:px-8">
                    <div className="flex items-center gap-3 rounded-xl bg-gray-100 px-4 py-2.5">
                        <span className="text-gray-400">⌕</span>

                        <input
                            type="text"
                            placeholder="Search Social-App..."
                            className="w-full border-0 bg-transparent text-sm outline-none placeholder:text-gray-400 focus:ring-0"
                        />
                    </div>
                </div>

                {/* RIGHT ACTIONS */}
                <div className="flex shrink-0 items-center gap-2 sm:gap-3">
                    <button
                        type="button"
                        className="relative flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-lg transition hover:bg-gray-200 sm:h-10 sm:w-10"
                        aria-label="Notifications"
                    >
                        ♧

                        <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
                    </button>

                    <Link href="/profile" aria-label="My profile">
                        <Avatar
                            initials={initials}
                            src={user.profile_photo}
                        />
                    </Link>
                </div>
            </div>
        </header>
    );
}
