import { Link } from '@inertiajs/react';

import type { ProfileUser } from '@/types/profile/types';
import { getProfileInitial } from '@/utils/profile/utils';

interface ProfileHeaderProps {
    user: ProfileUser;
    profilePhotoUrl: string | null;
    coverPhotoUrl: string | null;
    openPhotoModal: () => void;
    shareProfile: () => void;
    openBioModal: () => void;
}

export default function ProfileHeader({
    user,
    profilePhotoUrl,
    coverPhotoUrl,
    openPhotoModal,
    shareProfile,
    openBioModal,
}: ProfileHeaderProps) {
    const initial = getProfileInitial(user.name);

    return (
        <section className="border-b border-gray-200 bg-white">
            <div className="mx-auto max-w-6xl">

                {/* COVER PHOTO */}
                <div className="relative h-48 sm:h-64 md:h-80">
                    <div className="absolute inset-0 overflow-hidden bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 sm:rounded-b-xl">
                        {coverPhotoUrl && (
                            <img
                                src={coverPhotoUrl}
                                alt="Cover photo"
                                className="h-full w-full object-cover"
                            />
                        )}

                        <div className="absolute inset-0 bg-black/10" />
                    </div>

                    <Link
                        href="/profile/edit"
                        className="absolute bottom-3 right-3 z-10 rounded-lg bg-white/95 px-3 py-2 text-xs font-semibold shadow-md transition hover:bg-white sm:bottom-4 sm:right-4 sm:px-4 sm:text-sm"
                    >
                        📷 Edit Cover Photo
                    </Link>

                    {/* PROFILE PICTURE */}
                    <button
                        type="button"
                        onClick={openPhotoModal}
                        aria-label="View or change profile picture"
                        className="group absolute bottom-0 left-4 z-20 flex h-28 w-28 translate-y-1/2 items-center justify-center overflow-hidden rounded-full border-4 border-white bg-gray-200 text-4xl font-bold text-gray-600 shadow-lg sm:left-8 sm:h-36 sm:w-36 sm:text-5xl"
                    >
                        {profilePhotoUrl ? (
                            <img
                                src={profilePhotoUrl}
                                alt="Profile picture"
                                className="h-full w-full object-cover"
                            />
                        ) : (
                            initial
                        )}

                        <span className="absolute inset-0 flex items-center justify-center bg-black/40 text-xs font-bold text-white opacity-0 transition group-hover:opacity-100">
                            View Photo
                        </span>
                    </button>
                </div>

                {/* PROFILE INFORMATION */}
                <div className="px-4 pb-4 pt-16 sm:px-8 sm:pt-20">
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

                        <div className="min-w-0 pl-0 sm:pl-40">
                            <h1 className="break-words text-2xl font-extrabold sm:text-3xl">
                                {user.name}
                            </h1>

                            <p className="mt-1 text-sm text-gray-500">
                                Social-App Member
                            </p>
                        </div>

                        {/* ACTION BUTTONS */}
                        <div className="flex flex-wrap gap-2">
                            <Link
                                href="/profile/edit"
                                className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 sm:flex-none sm:px-5"
                            >
                                ✎ Edit Profile
                            </Link>

                            <button
                                type="button"
                                onClick={shareProfile}
                                className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-gray-100 px-4 py-2.5 text-sm font-semibold text-gray-800 transition hover:bg-gray-200 sm:flex-none sm:px-5"
                            >
                                ↗ Share Profile
                            </button>
                        </div>
                    </div>

                    {/* BIO PREVIEW */}
                    <div className="mt-5 max-w-2xl">
                        <button
                            type="button"
                            onClick={openBioModal}
                            className="group w-full rounded-lg text-left transition hover:bg-gray-50"
                        >
                            <p className="whitespace-pre-wrap break-words text-sm leading-6 text-gray-600">
                                {user.bio || 'Write something about yourself...'}
                            </p>

                            <span className="mt-2 inline-block text-xs font-semibold text-blue-600 opacity-100 transition sm:opacity-0 sm:group-hover:opacity-100">
                                ✎ Click to edit bio
                            </span>
                        </button>
                    </div>

                    {/* PROFILE TABS */}
                    <div className="mt-5 border-t border-gray-200">
                        <nav className="flex gap-6 overflow-x-auto sm:gap-8">
                            <a
                                href="#posts"
                                className="shrink-0 border-b-4 border-blue-600 px-2 py-4 text-sm font-bold text-blue-600"
                            >
                                Posts
                            </a>

                            <a
                                href="#about"
                                className="shrink-0 px-2 py-4 text-sm font-semibold text-gray-500 transition hover:text-blue-600"
                            >
                                About
                            </a>

                            <a
                                href="#photos"
                                className="shrink-0 px-2 py-4 text-sm font-semibold text-gray-500 transition hover:text-blue-600"
                            >
                                Photos
                            </a>
                        </nav>
                    </div>
                </div>
            </div>
        </section>
    );
}
