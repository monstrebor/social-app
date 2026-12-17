import { Link } from '@inertiajs/react';
import type { ReactNode } from 'react';

interface SidebarLinkProps {
    href: string;
    icon: ReactNode;
    children: ReactNode;
    active?: boolean;
}

export default function SidebarLink({
    href,
    icon,
    children,
    active = false,
}: SidebarLinkProps) {
    return (
        <Link
            href={href}
            className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition ${
                active
                    ? 'bg-indigo-50 font-semibold text-indigo-700'
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
            }`}
        >
            <span className="text-lg">{icon}</span>
            <span>{children}</span>
        </Link>
    );
}
