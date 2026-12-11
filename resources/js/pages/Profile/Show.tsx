
import { Head, Link, useForm } from '@inertiajs/react';
import { useEffect, useState } from 'react';

type User = {
    id: number;
    name: string;
    email: string;
    email_verified_at: string | null;
    profile_photo: string | null;
    cover_photo: string | null;
    bio: string | null;
};

type ProfileProps = {
    user: User;
};

// Convert stored image paths into browser URLs.
function getStorageUrl(path: string | null): string | null {
    if (!path) return null;

    if (path.startsWith('http://') || path.startsWith('https://')) {
        return path;
    }

    let cleanPath = path.replace(/^\/+/, '');

    if (cleanPath.startsWith('storage/')) {
        cleanPath = cleanPath.substring('storage/'.length);
    }

    return `/storage/${cleanPath}`;
}

export default function Show({ user }: ProfileProps) {
    const initial = user.name?.charAt(0).toUpperCase() || '?';

    // Modal states
    const [isPhotoModalOpen, setIsPhotoModalOpen] = useState(false);
    const [isBioModalOpen, setIsBioModalOpen] = useState(false);

    // Shared profile update form
    const {
        data,
        setData,
        put,
        processing,
        errors,
        reset,
    } = useForm({
        name: user.name,
        bio: user.bio ?? '',
        profile_photo: null as File | null,
        cover_photo: null as File | null,
    });

    // Profile photo preview
    const [photoPreview, setPhotoPreview] = useState<string | null>(
        getStorageUrl(user.profile_photo)
    );

    // Generate temporary preview when selecting a new profile photo.
    useEffect(() => {
        if (!data.profile_photo) {
            setPhotoPreview(getStorageUrl(user.profile_photo));
            return;
        }

        const objectUrl = URL.createObjectURL(data.profile_photo);

        setPhotoPreview(objectUrl);

        return () => {
            URL.revokeObjectURL(objectUrl);
        };
    }, [data.profile_photo, user.profile_photo]);

    const profilePhotoUrl = getStorageUrl(user.profile_photo);
    const coverPhotoUrl = getStorageUrl(user.cover_photo);

    // ==========================================
    // PROFILE PHOTO MODAL
    // ==========================================

    const openPhotoModal = () => {
        setData('profile_photo', null);
        setIsPhotoModalOpen(true);
    };

    const closePhotoModal = () => {
        if (processing) return;

        setIsPhotoModalOpen(false);
        reset('profile_photo');
    };

    const uploadProfilePhoto = () => {
        if (!data.profile_photo || processing) return;

        put('/profile', {
            forceFormData: true,

            onSuccess: () => {
                setIsPhotoModalOpen(false);
                reset('profile_photo');
            },

            onError: (validationErrors) => {
                console.error(
                    'Profile photo upload failed:',
                    validationErrors
                );
            },
        });
    };

    // ==========================================
    // BIO MODAL
    // ==========================================

    const openBioModal = () => {
        setData('bio', user.bio ?? '');
        setIsBioModalOpen(true);
    };

    const closeBioModal = () => {
        if (processing) return;

        setIsBioModalOpen(false);
        setData('bio', user.bio ?? '');
    };

    const saveBio = () => {
        if (processing) return;

        put('/profile', {
            forceFormData: true,

            onSuccess: () => {
                setIsBioModalOpen(false);
            },

            onError: (validationErrors) => {
                console.error('Bio update failed:', validationErrors);
            },
        });
    };

    // ==========================================
    // SHARE PROFILE
    // ==========================================

    const shareProfile = async () => {
        try {
            await navigator.clipboard.writeText(window.location.href);
            alert('Profile link copied!');
        } catch {
            alert('Unable to copy profile link.');
        }
    };

    return (
        <>
            <Head title={`${user.name} | Profile`} />

            <main className="min-h-screen overflow-x-hidden bg-[#f0f2f5] text-gray-900">

                {/* TOP NAVIGATION */}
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

                {/* PROFILE HEADER */}
                <section className="border-b border-gray-200 bg-white">
                    <div className="mx-auto max-w-6xl">

                        {/* COVER PHOTO CONTAINER */}
                        <div className="relative h-48 sm:h-64 md:h-80">

                            {/* COVER IMAGE */}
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

                            {/* EDIT COVER BUTTON */}
                            <Link
                                href="/profile/edit"
                                className="absolute bottom-3 right-3 z-10 rounded-lg bg-white/95 px-3 py-2 text-xs font-semibold shadow-md transition hover:bg-white sm:bottom-4 sm:right-4 sm:px-4 sm:text-sm"
                            >
                                📷 Edit Cover Photo
                            </Link>

                            {/* CLICKABLE PROFILE PICTURE */}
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

                                {/* NAME AND MEMBER INFO */}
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

                            {/* CLICKABLE BIO */}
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

                {/* PROFILE CONTENT */}
                <div className="mx-auto grid max-w-6xl grid-cols-1 gap-5 px-4 py-5 sm:py-6 lg:grid-cols-5">

                    {/* LEFT COLUMN */}
                    <aside className="min-w-0 space-y-5 lg:col-span-2">

                        {/* INTRO CARD */}
                        <section
                            id="about"
                            className="rounded-xl bg-white p-4 shadow-sm sm:p-5"
                        >
                            <h2 className="text-xl font-extrabold">
                                Intro
                            </h2>

                            {/* CLICKABLE INTRO BIO */}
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

                        {/* PHOTOS CARD */}
                        <section
                            id="photos"
                            className="rounded-xl bg-white p-4 shadow-sm sm:p-5"
                        >
                            <div className="flex items-center justify-between gap-3">
                                <h2 className="text-xl font-extrabold">
                                    Photos
                                </h2>

                                <Link
                                    href="/profile/edit"
                                    className="shrink-0 text-sm font-semibold text-blue-600 hover:underline"
                                >
                                    Add Photos
                                </Link>
                            </div>

                            <div className="mt-4 grid grid-cols-2 gap-2">
                                {profilePhotoUrl ? (
                                    <img
                                        src={profilePhotoUrl}
                                        alt="Profile"
                                        className="aspect-square w-full rounded-lg object-cover"
                                    />
                                ) : (
                                    <div className="flex aspect-square items-center justify-center rounded-lg bg-gray-100 text-4xl">
                                        👤
                                    </div>
                                )}

                                {coverPhotoUrl ? (
                                    <img
                                        src={coverPhotoUrl}
                                        alt="Cover"
                                        className="aspect-square w-full rounded-lg object-cover"
                                    />
                                ) : (
                                    <div className="flex aspect-square items-center justify-center rounded-lg bg-gray-100 text-4xl">
                                        🖼️
                                    </div>
                                )}
                            </div>
                        </section>
                    </aside>

                    {/* RIGHT COLUMN */}
                    <section
                        id="posts"
                        className="min-w-0 space-y-5 lg:col-span-3"
                    >

                        {/* CREATE POST */}
                        <div className="rounded-xl bg-white p-4 shadow-sm sm:p-5">
                            <h2 className="text-lg font-bold">
                                Posts
                            </h2>

                            <div className="mt-4 flex min-w-0 items-center gap-3">
                                <button
                                    type="button"
                                    onClick={openPhotoModal}
                                    aria-label="Change profile picture"
                                    className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-gray-200 font-bold"
                                >
                                    {profilePhotoUrl ? (
                                        <img
                                            src={profilePhotoUrl}
                                            alt="Profile"
                                            className="h-full w-full object-cover"
                                        />
                                    ) : (
                                        initial
                                    )}
                                </button>

                                <Link
                                    href="/home"
                                    className="min-w-0 flex-1 rounded-full bg-gray-100 px-4 py-3 text-sm text-gray-500 transition hover:bg-gray-200 sm:px-5"
                                >
                                    What's on your mind, {user.name}?
                                </Link>
                            </div>
                        </div>

                        {/* EMPTY POSTS */}
                        <div className="rounded-xl bg-white px-4 py-12 text-center shadow-sm sm:px-5 sm:py-14">
                            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gray-100 text-4xl">
                                📝
                            </div>

                            <h3 className="mt-5 text-lg font-bold">
                                No Posts Yet
                            </h3>

                            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-gray-500">
                                When you share posts, they'll appear here on your profile.
                            </p>

                            <Link
                                href="/home"
                                className="mt-5 inline-block rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                            >
                                Go to Home
                            </Link>
                        </div>
                    </section>
                </div>

                {/* FOOTER */}
                <footer className="px-4 py-8 text-center text-xs text-gray-400">
                    © {new Date().getFullYear()} Social-App. All rights reserved.
                </footer>
            </main>

            {/* ====================================== */}
            {/* PROFILE PHOTO MODAL */}
            {/* ====================================== */}

            {isPhotoModalOpen && (
                <div
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
                    onClick={closePhotoModal}
                >
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="photo-modal-title"
                        className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* HEADER */}
                        <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
                            <h2
                                id="photo-modal-title"
                                className="text-lg font-bold text-gray-900"
                            >
                                Profile Picture
                            </h2>

                            <button
                                type="button"
                                onClick={closePhotoModal}
                                disabled={processing}
                                aria-label="Close modal"
                                className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-2xl text-gray-600 transition hover:bg-gray-200 disabled:opacity-50"
                            >
                                &times;
                            </button>
                        </div>

                        {/* BODY */}
                        <div className="flex flex-col items-center px-6 py-7">

                            {/* IMAGE PREVIEW */}
                            <div className="h-56 w-56 overflow-hidden rounded-full border border-gray-200 bg-gray-100 shadow-sm sm:h-64 sm:w-64">
                                {photoPreview ? (
                                    <img
                                        src={photoPreview}
                                        alt="Profile photo preview"
                                        className="h-full w-full object-cover"
                                    />
                                ) : (
                                    <div className="flex h-full w-full items-center justify-center text-7xl font-bold text-gray-400">
                                        {initial}
                                    </div>
                                )}
                            </div>

                            <h3 className="mt-5 text-lg font-bold text-gray-900">
                                {user.name}
                            </h3>

                            <p className="mt-1 text-sm text-gray-500">
                                Your profile picture
                            </p>

                            {/* UPLOAD BUTTON */}
                            <label
                                htmlFor="modal_profile_photo"
                                className="mt-6 w-full cursor-pointer rounded-xl bg-blue-600 px-5 py-3 text-center text-sm font-bold text-white transition hover:bg-blue-700"
                            >
                                📷 Upload New Profile Photo
                            </label>

                            <input
                                id="modal_profile_photo"
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                className="hidden"
                                disabled={processing}
                                onChange={(e) => {
                                    const file = e.target.files?.[0] ?? null;

                                    setData('profile_photo', file);

                                    // Allow selecting the same file again.
                                    e.target.value = '';
                                }}
                            />

                            {errors.profile_photo && (
                                <p className="mt-3 w-full text-center text-sm text-red-500">
                                    {errors.profile_photo}
                                </p>
                            )}

                            {/* SAVE BUTTON */}
                            {data.profile_photo && (
                                <button
                                    type="button"
                                    onClick={uploadProfilePhoto}
                                    disabled={processing}
                                    className="mt-3 w-full rounded-xl bg-green-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    {processing
                                        ? 'Uploading Photo...'
                                        : 'Save New Profile Photo'}
                                </button>
                            )}

                            {/* CANCEL */}
                            <button
                                type="button"
                                onClick={closePhotoModal}
                                disabled={processing}
                                className="mt-3 w-full rounded-xl bg-gray-100 px-5 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-200 disabled:opacity-50"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* ====================================== */}
            {/* EDIT BIO MODAL */}
            {/* ====================================== */}

            {isBioModalOpen && (
                <div
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
                    onClick={closeBioModal}
                >
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="bio-modal-title"
                        className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* HEADER */}
                        <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
                            <h2
                                id="bio-modal-title"
                                className="text-lg font-bold text-gray-900"
                            >
                                Edit Bio
                            </h2>

                            <button
                                type="button"
                                onClick={closeBioModal}
                                disabled={processing}
                                aria-label="Close bio editor"
                                className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-2xl text-gray-600 transition hover:bg-gray-200 disabled:opacity-50"
                            >
                                &times;
                            </button>
                        </div>

                        {/* BODY */}
                        <div className="p-6">
                            <label
                                htmlFor="profile_bio"
                                className="mb-2 block text-sm font-semibold text-gray-700"
                            >
                                About Yourself
                            </label>

                            <textarea
                                id="profile_bio"
                                value={data.bio}
                                onChange={(e) => setData('bio', e.target.value)}
                                rows={6}
                                maxLength={5000}
                                placeholder="Write something about yourself..."
                                disabled={processing}
                                className="w-full resize-y rounded-xl border border-gray-300 px-4 py-3 text-sm leading-6 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-gray-100"
                            />

                            <div className="mt-2 flex items-start justify-between gap-3">
                                {errors.bio ? (
                                    <p className="text-sm text-red-500">
                                        {errors.bio}
                                    </p>
                                ) : (
                                    <p className="text-xs text-gray-400">
                                        Share something about yourself.
                                    </p>
                                )}

                                <span className="shrink-0 text-xs text-gray-400">
                                    {data.bio.length}/5000
                                </span>
                            </div>

                            {/* ACTION BUTTONS */}
                            <div className="mt-6 flex justify-end gap-3">
                                <button
                                    type="button"
                                    onClick={closeBioModal}
                                    disabled={processing}
                                    className="rounded-lg bg-gray-100 px-5 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-200 disabled:opacity-50"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="button"
                                    onClick={saveBio}
                                    disabled={processing}
                                    className="rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-bold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    {processing ? 'Saving...' : 'Save Bio'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
