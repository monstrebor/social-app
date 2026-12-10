
import { Head, Link, useForm } from '@inertiajs/react';

type User = {
    id: number;
    name: string;
    email: string;
};

type ProfileProps = {
    user: User;
};

export default function Edit({ user }: ProfileProps) {
    const { data, setData, put, processing, errors } = useForm({
        name: user.name,
    });

    function submit(e: React.FormEvent) {
        e.preventDefault();

        put('/profile');
    }

    return (
        <>
            <Head title="Edit Profile" />

            <main className="min-h-screen bg-gray-50 px-4 py-10">
                <div className="mx-auto max-w-3xl">

                    <Link
                        href="/profile"
                        className="text-sm font-medium text-gray-500 hover:text-black"
                    >
                        ← Back to Profile
                    </Link>

                    <div className="mt-6 rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
                        <h1 className="text-2xl font-bold text-gray-900">
                            Edit Profile
                        </h1>

                        <p className="mt-2 text-sm text-gray-500">
                            Update your personal account information.
                        </p>

                        <form onSubmit={submit} className="mt-8 space-y-6">

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                    Full Name
                                </label>

                                <input
                                    type="text"
                                    value={data.name}
                                    onChange={(e) =>
                                        setData('name', e.target.value)
                                    }
                                    className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-black focus:ring-2 focus:ring-gray-200"
                                    placeholder="Enter your full name"
                                />

                                {errors.name && (
                                    <p className="mt-2 text-sm text-red-500">
                                        {errors.name}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                    Email Address
                                </label>

                                <input
                                    type="email"
                                    value={user.email}
                                    disabled
                                    className="w-full cursor-not-allowed rounded-xl border border-gray-200 bg-gray-100 px-4 py-3 text-gray-500"
                                />

                                <p className="mt-2 text-xs text-gray-400">
                                    Email editing will be available in a later step.
                                </p>
                            </div>

                            <div className="flex flex-wrap justify-end gap-3 border-t border-gray-100 pt-6">
                                <Link
                                    href="/profile"
                                    className="rounded-xl border border-gray-300 px-5 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50"
                                >
                                    Cancel
                                </Link>

                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="rounded-xl bg-black px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    {processing ? 'Saving...' : 'Save Changes'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </main>
        </>
    );
}
