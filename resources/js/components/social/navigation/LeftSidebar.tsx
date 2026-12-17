
import { router } from '@inertiajs/react';

import Avatar from '@/components/social/Avatar';
import SidebarLink from '@/components/social/SidebarLink';

import { getInitials } from '@/utils/social/utils';
import type { User } from '@/types/social/types';

interface LeftSidebarProps {
    user: User;
}

export default function LeftSidebar({ user }: LeftSidebarProps) {
    const initials = getInitials(user.name);
    const username = user.email.split('@')[0] || `user${user.id}`;

    const handleLogout = () => {
        router.post('/logout');
    };

    return (
        <aside className="hidden lg:block">
            <div className="sticky top-24 space-y-6">

                {/* USER PROFILE */}
                <div className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-5">
                    <a href="/profile">
                        <div className="flex items-center gap-3">
                            <Avatar
                                initials={initials}
                                size="large"
                                src={user.profile_photo}
                            />

                            <div className="min-w-0">
                                <h2 className="truncate text-sm font-bold">
                                    {user.name}
                                </h2>

                                <p className="truncate text-xs text-gray-500">
                                    @{username}
                                </p>
                            </div>
                        </div>
                    </a>

                    {/* FOLLOWERS */}
                    <div className="mt-5 border-t border-gray-100 pt-4">
                        <div className="grid grid-cols-2 text-center">
                            <div>
                                <p className="font-bold">120</p>
                                <p className="text-xs text-gray-500">Followers</p>
                            </div>

                            <div>
                                <p className="font-bold">85</p>
                                <p className="text-xs text-gray-500">Following</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* MAIN NAVIGATION */}
                <nav className="space-y-1">
                    <p className="mb-3 px-4 text-xs font-bold uppercase tracking-wider text-gray-400">
                        Menu
                    </p>

                    <SidebarLink icon="⌂" href="/home" active>
                        Home
                    </SidebarLink>

                    <SidebarLink icon="◎" href="/profile">
                        My Profile
                    </SidebarLink>

                    <SidebarLink icon="⌕" href="#explore">
                        Explore
                    </SidebarLink>

                    <SidebarLink icon="♡" href="#notifications">
                        Notifications
                    </SidebarLink>

                    <SidebarLink icon="✉" href="#messages">
                        Messages
                    </SidebarLink>

                    <SidebarLink icon="▣" href="#bookmarks">
                        Bookmarks
                    </SidebarLink>
                </nav>

                {/* SETTINGS AND LOGOUT */}
                <div className="space-y-1 border-t border-gray-200 pt-4">
                    <SidebarLink icon="⚙" href="#settings">
                        Settings
                    </SidebarLink>

                    <button
                        type="button"
                        onClick={handleLogout}
                        className="flex w-full items-center gap-4 rounded-xl px-4 py-3 text-left text-sm font-medium text-red-500 transition hover:bg-red-50"
                    >
                        <span className="w-5 text-center text-lg">
                            ↪
                        </span>
                        Logout
                    </button>
                </div>

            </div>
        </aside>
    );
}
