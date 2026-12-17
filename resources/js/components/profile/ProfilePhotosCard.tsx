import { Link } from '@inertiajs/react';

interface ProfilePhotosCardProps {
    profilePhotoUrl: string | null;
    coverPhotoUrl: string | null;
}

export default function ProfilePhotosCard({
    profilePhotoUrl,
    coverPhotoUrl,
}: ProfilePhotosCardProps) {
    return (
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
    );
}
