
import { Head, Link } from '@inertiajs/react';

type User = {
    id: number;
    name: string;
    email: string;
    email_verified_at: string | null;
};

type ProfileProps = {
    user: User;
};

export default function Show({ user }: ProfileProps) {
    const initial = user.name?.charAt(0).toUpperCase() || '?';

    return (
        <>
            <Head title="My Profile" />

            <main className="min-h-screen bg-gray-50 px-4 py-10">
                <div className="mx-auto max-w-4xl">

                    <div className="mb-8">
                        <Link
                            href="/home"
                            className="text-sm font-medium text-gray-500 hover:text-black"
                        >
                            ← Back to Home
                        </Link>

                        <h1 className="mt-5 text-3xl font-bold text-gray-900">
                            My Profile
                        </h1>

                        <p className="mt-2 text-gray-500">
                            Manage and view your account information.
                        </p>
                    </div>

                    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">

                        {/* PROFILE HEADER */}
                        <div className="bg-gray-900 px-8 py-10 text-white">
                            <div className="flex flex-col items-center gap-5 sm:flex-row">
                                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-white text-4xl font-bold text-gray-900">
                                    {initial}
                                </div>

                                <div className="text-center sm:text-left">
                                    <h2 className="text-2xl font-bold">
                                        {user.name}
                                    </h2>

                                    <p className="mt-1 text-sm text-gray-300">
                                        {user.email}
                                    </p>

                                    <span className="mt-3 inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-medium">
                                        Social-App Member
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* ACCOUNT INFORMATION */}
                        <div className="p-8">
                            <div className="mb-6 flex items-center justify-between">
                                <h3 className="text-lg font-bold text-gray-900">
                                    Account Information
                                </h3>

                                <Link
                                    href="/profile/edit"
                                    className="rounded-xl bg-black px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-gray-800"
                                >
                                    Edit Profile
                                </Link>
                            </div>

                            <div className="grid gap-6 sm:grid-cols-2">
                                <div>
                                    <p className="text-sm text-gray-400">
                                        User ID
                                    </p>
                                    <p className="mt-1 font-medium text-gray-900">
                                        #{user.id}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-sm text-gray-400">
                                        Full Name
                                    </p>
                                    <p className="mt-1 font-medium text-gray-900">
                                        {user.name}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-sm text-gray-400">
                                        Email Address
                                    </p>
                                    <p className="mt-1 font-medium text-gray-900">
                                        {user.email}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-sm text-gray-400">
                                        Email Verification
                                    </p>
                                    <p className="mt-1 font-medium text-gray-900">
                                        {user.email_verified_at
                                            ? 'Verified'
                                            : 'Not verified'}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </>
    );
}
