import { Head, Link, useForm } from '@inertiajs/react';
import { useEffect, useState } from 'react';

type User = {
    id: number;
    name: string;
    email: string;
    profile_photo: string | null;
    cover_photo: string | null;
    bio: string | null;
};

type ProfileProps = {
    user: User;
};

// Convert the stored image path into a browser URL.
function getStorageUrl(path: string | null): string | null {
    if (!path) return null;

    // Already a complete URL.
    if (path.startsWith('http://') || path.startsWith('https://')) {
        return path;
    }

    // Remove leading slashes.
    let cleanPath = path.replace(/^\/+/, '');

    // Avoid adding /storage twice.
    if (cleanPath.startsWith('storage/')) {
        cleanPath = cleanPath.substring('storage/'.length);
    }

    return `/storage/${cleanPath}`;
}

export default function Edit({ user }: ProfileProps) {
    const { data, setData, put, processing, errors } = useForm({
        name: user.name,
        bio: user.bio ?? '',
        profile_photo: null as File | null,
        cover_photo: null as File | null,
    });

    const [profilePreview, setProfilePreview] = useState<string | null>(
        getStorageUrl(user.profile_photo)
    );

    const [coverPreview, setCoverPreview] = useState<string | null>(
        getStorageUrl(user.cover_photo)
    );

    // Update profile picture preview when a new file is selected.
    useEffect(() => {
        if (!data.profile_photo) {
            setProfilePreview(getStorageUrl(user.profile_photo));
            return;
        }

        const objectUrl = URL.createObjectURL(data.profile_photo);
        setProfilePreview(objectUrl);

        return () => {
            URL.revokeObjectURL(objectUrl);
        };
    }, [data.profile_photo, user.profile_photo]);

    // Update cover photo preview when a new file is selected.
    useEffect(() => {
        if (!data.cover_photo) {
            setCoverPreview(getStorageUrl(user.cover_photo));
            return;
        }

        const objectUrl = URL.createObjectURL(data.cover_photo);
        setCoverPreview(objectUrl);

        return () => {
            URL.revokeObjectURL(objectUrl);
        };
    }, [data.cover_photo, user.cover_photo]);

    function submit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        put('/profile', {
            forceFormData: true,

            onSuccess: () => {
                console.log('Profile updated successfully.');
            },

            onError: (validationErrors) => {
                console.error('Profile validation errors:', validationErrors);
            },
        });
    }

    return (
        <>
            <Head title="Edit Profile" />

            <main className="min-h-screen bg-[#f0f2f5] pb-12">
                {/* HEADER */}
                <header className="border-b border-gray-200 bg-white">
                    <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
                        <Link
                            href="/home"
                            className="text-2xl font-extrabold text-blue-600"
                        >
                            Social-App
                        </Link>

                        <Link
                            href="/profile"
                            className="rounded-lg bg-gray-100 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-200"
                        >
                            Back to Profile
                        </Link>
                    </div>
                </header>

                <div className="mx-auto mt-8 max-w-4xl px-4">
                    {/* PAGE TITLE */}
                    <div className="mb-6">
                        <h1 className="text-2xl font-extrabold text-gray-900">
                            Edit Profile
                        </h1>

                        <p className="mt-1 text-sm text-gray-500">
                            Customize your profile and let people know more about you.
                        </p>
                    </div>

                    <form onSubmit={submit} className="space-y-6">
                        {/* PROFILE PREVIEW CARD */}
                        <section className="overflow-hidden rounded-xl bg-white shadow-sm">
                            {/* COVER PHOTO */}
                            <div className="relative h-56 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 sm:h-72">
                                {coverPreview && (
                                    <img
                                        key={coverPreview}
                                        src={coverPreview}
                                        alt="Cover preview"
                                        className="h-full w-full object-cover"
                                        onError={() => {
                                            console.error(
                                                'Unable to load cover photo:',
                                                coverPreview
                                            );
                                        }}
                                    />
                                )}

                                <label
                                    htmlFor="cover_photo"
                                    className="absolute bottom-4 right-4 cursor-pointer rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-gray-800 shadow-md transition hover:bg-gray-100"
                                >
                                    📷 Edit Cover Photo
                                </label>

                                <input
                                    id="cover_photo"
                                    type="file"
                                    accept="image/jpeg,image/png,image/webp"
                                    className="hidden"
                                    onChange={(e) => {
                                        const file = e.target.files?.[0] ?? null;
                                        setData('cover_photo', file);
                                    }}
                                />
                            </div>

                            {/* PROFILE PICTURE */}
                            <div className="px-6 pb-6">
                                <div className="flex flex-col items-center gap-4 sm:flex-row">
                                    <div className="-mt-14 relative h-36 w-36 shrink-0 overflow-hidden rounded-full border-4 border-white bg-gray-200 shadow-md">
                                        {profilePreview ? (
                                            <img
                                                key={profilePreview}
                                                src={profilePreview}
                                                alt="Profile preview"
                                                className="h-full w-full object-cover"
                                                onError={() => {
                                                    console.error(
                                                        'Unable to load profile photo:',
                                                        profilePreview
                                                    );
                                                }}
                                            />
                                        ) : (
                                            <div className="flex h-full w-full items-center justify-center text-5xl font-bold text-gray-500">
                                                {data.name.charAt(0).toUpperCase()}
                                            </div>
                                        )}
                                    </div>

                                    <div className="pt-2 text-center sm:pt-4 sm:text-left">
                                        <h2 className="text-xl font-bold text-gray-900">
                                            {data.name || user.name}
                                        </h2>

                                        <p className="text-sm text-gray-500">
                                            Profile picture
                                        </p>

                                        <label
                                            htmlFor="profile_photo"
                                            className="mt-3 inline-block cursor-pointer rounded-lg bg-gray-100 px-4 py-2 text-sm font-semibold text-gray-800 transition hover:bg-gray-200"
                                        >
                                            Change Profile Picture
                                        </label>

                                        <input
                                            id="profile_photo"
                                            type="file"
                                            accept="image/jpeg,image/png,image/webp"
                                            className="hidden"
                                            onChange={(e) => {
                                                const file = e.target.files?.[0] ?? null;
                                                setData('profile_photo', file);
                                            }}
                                        />
                                    </div>
                                </div>

                                {errors.profile_photo && (
                                    <p className="mt-2 text-sm text-red-500">
                                        {errors.profile_photo}
                                    </p>
                                )}

                                {errors.cover_photo && (
                                    <p className="mt-2 text-sm text-red-500">
                                        {errors.cover_photo}
                                    </p>
                                )}

                                <p className="mt-4 text-xs text-gray-400">
                                    Supported formats: JPG, PNG, WebP.
                                </p>
                            </div>
                        </section>

                        {/* PERSONAL INFORMATION */}
                        <section className="rounded-xl bg-white p-6 shadow-sm sm:p-8">
                            <h2 className="text-lg font-extrabold text-gray-900">
                                Personal Information
                            </h2>

                            <p className="mt-1 text-sm text-gray-500">
                                Update your basic account information.
                            </p>

                            <div className="mt-6 space-y-5">
                                {/* NAME */}
                                <div>
                                    <label
                                        htmlFor="name"
                                        className="mb-2 block text-sm font-semibold text-gray-700"
                                    >
                                        Full Name
                                    </label>

                                    <input
                                        id="name"
                                        type="text"
                                        value={data.name}
                                        onChange={(e) =>
                                            setData('name', e.target.value)
                                        }
                                        className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                        placeholder="Enter your full name"
                                    />

                                    {errors.name && (
                                        <p className="mt-2 text-sm text-red-500">
                                            {errors.name}
                                        </p>
                                    )}
                                </div>

                                {/* EMAIL */}
                                <div>
                                    <label
                                        htmlFor="email"
                                        className="mb-2 block text-sm font-semibold text-gray-700"
                                    >
                                        Email Address
                                    </label>

                                    <input
                                        id="email"
                                        type="email"
                                        value={user.email}
                                        disabled
                                        className="w-full cursor-not-allowed rounded-xl border border-gray-200 bg-gray-100 px-4 py-3 text-gray-500"
                                    />

                                    <p className="mt-2 text-xs text-gray-400">
                                        Email address cannot be changed here.
                                    </p>
                                </div>

                                {/* BIO */}
                                <div>
                                    <div className="mb-2 flex items-center justify-between">
                                        <label
                                            htmlFor="bio"
                                            className="text-sm font-semibold text-gray-700"
                                        >
                                            Bio
                                        </label>

                                        <span className="text-xs text-gray-400">
                                            {data.bio.length}/5000
                                        </span>
                                    </div>

                                    <textarea
                                        id="bio"
                                        value={data.bio}
                                        onChange={(e) =>
                                            setData('bio', e.target.value)
                                        }
                                        rows={7}
                                        maxLength={5000}
                                        placeholder="Write something about yourself..."
                                        className="w-full resize-y rounded-xl border border-gray-300 px-4 py-3 leading-6 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                    />

                                    {errors.bio && (
                                        <p className="mt-2 text-sm text-red-500">
                                            {errors.bio}
                                        </p>
                                    )}

                                    <p className="mt-2 text-xs text-gray-400">
                                        Tell people about your interests, hobbies, work, or anything you want to share.
                                    </p>
                                </div>
                            </div>
                        </section>

                        {/* SAVE BUTTONS */}
                        <div className="flex flex-wrap justify-end gap-3 rounded-xl bg-white p-5 shadow-sm">
                            <Link
                                href="/profile"
                                className="rounded-lg bg-gray-100 px-6 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-200"
                            >
                                Cancel
                            </Link>

                            <button
                                type="submit"
                                disabled={processing}
                                className="rounded-lg bg-blue-600 px-7 py-3 text-sm font-bold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                {processing ? 'Saving...' : 'Save Changes'}
                            </button>
                        </div>
                    </form>
                </div>
            </main>
        </>
    );
}
