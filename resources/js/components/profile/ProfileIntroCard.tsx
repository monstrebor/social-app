import { Link } from '@inertiajs/react';

import type { ProfileUser } from '@/types/profile/types';

interface ProfileIntroCardProps {
    user: ProfileUser;
    openBioModal: () => void;
}

export default function ProfileIntroCard({
    user,
    openBioModal,
}: ProfileIntroCardProps) {
    return (
        <section
            id="about"
            className="rounded-xl bg-white p-4 shadow-sm sm:p-5"
        >
            <h2 className="text-xl font-extrabold">
                Intro
            </h2>

            <button
                type="button"
                onClick={openBioModal}
                className="mt-4 w-full rounded-lg text-center transition hover:bg-gray-50"
            >
                <p className="whitespace-pre-wrap break-words text-sm leading-6 text-gray-600">
                    {user.bio || 'No bio available yet.'}
                </p>

                <span className="mt-2 inline-block text-xs font-semibold text-blue-600">
                    ✎ Edit Bio
                </span>
            </button>

            <div className="my-4 border-t border-gray-100" />

            <div className="space-y-4 text-sm text-gray-600">
                <div className="flex min-w-0 items-start gap-3">
                    <span className="shrink-0 text-xl">✉</span>
                    <span className="break-all">{user.email}</span>
                </div>

                <div className="flex items-center gap-3">
                    <span className="shrink-0 text-xl">👤</span>
                    <span>Member #{user.id}</span>
                </div>

                <div className="flex items-center gap-3">
                    <span className="shrink-0 text-xl">✓</span>
                    <span>
                        {user.email_verified_at
                            ? 'Email verified'
                            : 'Email not verified'}
                    </span>
                </div>
            </div>

            <Link
                href="/profile/edit"
                className="mt-5 block rounded-lg bg-gray-100 py-2.5 text-center text-sm font-bold text-gray-800 transition hover:bg-gray-200"
            >
                Edit Details
            </Link>
        </section>
    );
}
