import FlashNotification from '@/components/FlashNotification';
import { Head, Link } from '@inertiajs/react';

export default function Welcome() {
    return (
        <>
            <Head title="Social-App | Connect With Everyone" />
<FlashNotification />
            <div className="min-h-screen bg-white text-gray-900">

                {/* NAVIGATION */}
                <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/90 backdrop-blur">
                    <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

                        <Link href="/" className="flex items-center gap-2">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-xl font-bold text-white">
                                S
                            </div>

                            <span className="text-xl font-bold tracking-tight">
                                Social<span className="text-blue-600">App</span>
                            </span>
                        </Link>

                        <div className="hidden items-center gap-8 text-sm font-medium text-gray-600 md:flex">
                            <a href="#home" className="transition hover:text-blue-600">
                                Home
                            </a>

                            <a href="#features" className="transition hover:text-blue-600">
                                Features
                            </a>

                            <a href="#about" className="transition hover:text-blue-600">
                                About
                            </a>
                        </div>

                        <div className="flex items-center gap-3">
                            <Link
                                href="/login"
                                className="hidden rounded-lg px-4 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-100 sm:block"
                            >
                                Log In
                            </Link>

                            <Link
                                href="/register"
                                className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
                            >
                                Get Started
                            </Link>
                        </div>
                    </nav>
                </header>

                {/* HERO SECTION */}
                <main>
                    <section
                        id="home"
                        className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-indigo-50"
                    >
                        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 lg:grid-cols-2 lg:py-32">

                            {/* HERO TEXT */}
                            <div className="relative z-10">
                                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-sm font-medium text-blue-700 shadow-sm">
                                    <span className="h-2 w-2 rounded-full bg-green-500" />
                                    Your community starts here
                                </div>

                                <h1 className="max-w-2xl text-5xl font-extrabold leading-tight tracking-tight text-gray-900 md:text-6xl">
                                    Connect with people.
                                    <span className="mt-2 block text-blue-600">
                                        Share your world.
                                    </span>
                                </h1>

                                <p className="mt-6 max-w-xl text-lg leading-8 text-gray-600">
                                    Discover new connections, share your thoughts,
                                    and stay close to the people who matter.
                                    Everything you love about social networking
                                    starts here.
                                </p>

                                <div className="mt-9 flex flex-wrap gap-4">
                                    <Link
                                        href="/register"
                                        className="rounded-xl bg-blue-600 px-7 py-4 font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-blue-700"
                                    >
                                        Create Your Account →
                                    </Link>

                                    <Link
                                        href="/login"
                                        className="rounded-xl border border-gray-200 bg-white px-7 py-4 font-semibold text-gray-700 transition hover:border-blue-300 hover:text-blue-600"
                                    >
                                        I Already Have an Account
                                    </Link>
                                </div>

                                <div className="mt-10 flex items-center gap-3 text-sm text-gray-500">
                                    <div className="flex -space-x-2">
                                        <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-blue-200 font-bold text-blue-700">A</div>
                                        <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-purple-200 font-bold text-purple-700">J</div>
                                        <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-pink-200 font-bold text-pink-700">M</div>
                                    </div>

                                    <span>Meet people and build your community.</span>
                                </div>
                            </div>

                            {/* SOCIAL FEED PREVIEW */}
                            <div className="relative mx-auto w-full max-w-lg">

                                <div className="absolute -left-10 top-10 h-40 w-40 rounded-full bg-blue-200/50 blur-3xl" />
                                <div className="absolute -right-10 bottom-10 h-40 w-40 rounded-full bg-purple-200/50 blur-3xl" />

                                <div className="relative rounded-3xl border border-gray-100 bg-white p-5 shadow-2xl shadow-blue-900/10">

                                    <div className="mb-6 flex items-center justify-between">
                                        <div>
                                            <p className="text-lg font-bold">Your Feed</p>
                                            <p className="text-sm text-gray-400">Discover what's happening</p>
                                        </div>

                                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                                            ✨
                                        </div>
                                    </div>

                                    {/* POST 1 */}
                                    <div className="mb-5 rounded-2xl border border-gray-100 p-4">
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-purple-100 font-bold text-purple-700">
                                                JD
                                            </div>

                                            <div>
                                                <p className="text-sm font-bold">Jane Doe</p>
                                                <p className="text-xs text-gray-400">Just now · Public</p>
                                            </div>
                                        </div>

                                        <p className="mt-4 text-sm leading-6 text-gray-700">
                                            Every day is a new opportunity to connect,
                                            learn, and share something meaningful. 💙
                                        </p>

                                        <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-3 text-sm text-gray-400">
                                            <span>♡ 128 Likes</span>
                                            <span>24 Comments</span>
                                        </div>
                                    </div>

                                    {/* POST 2 */}
                                    <div className="rounded-2xl border border-gray-100 p-4">
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-orange-100 font-bold text-orange-700">
                                                MS
                                            </div>

                                            <div>
                                                <p className="text-sm font-bold">Michael Smith</p>
                                                <p className="text-xs text-gray-400">Recently · Public</p>
                                            </div>
                                        </div>

                                        <div className="mt-4 flex h-36 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-500">
                                            <div className="text-center text-white">
                                                <p className="text-3xl">🌎</p>
                                                <p className="mt-2 font-semibold">Explore. Connect. Share.</p>
                                            </div>
                                        </div>

                                        <div className="mt-4 flex items-center justify-between text-sm text-gray-400">
                                            <span>♡ 86 Likes</span>
                                            <span>12 Comments</span>
                                        </div>
                                    </div>

                                    <div className="mt-5 rounded-xl bg-blue-50 p-3 text-center text-sm font-medium text-blue-700">
                                        Your next connection starts here.
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* FEATURES */}
                    <section id="features" className="px-6 py-24">
                        <div className="mx-auto max-w-7xl">

                            <div className="mx-auto mb-16 max-w-2xl text-center">
                                <p className="font-semibold uppercase tracking-widest text-blue-600">
                                    What you can do
                                </p>

                                <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
                                    Everything you need to stay connected
                                </h2>

                                <p className="mt-4 leading-7 text-gray-500">
                                    A place where sharing experiences and
                                    building relationships feels simple.
                                </p>
                            </div>

                            <div className="grid gap-7 md:grid-cols-3">

                                <FeatureCard
                                    icon="💬"
                                    title="Share Your Thoughts"
                                    description="Create posts, express yourself, and share moments with your community."
                                    color="bg-blue-50"
                                />

                                <FeatureCard
                                    icon="🤝"
                                    title="Build Connections"
                                    description="Discover people, make friends, and grow your network."
                                    color="bg-purple-50"
                                />

                                <FeatureCard
                                    icon="🌍"
                                    title="Explore Communities"
                                    description="Discover different interests and connect with people who share them."
                                    color="bg-orange-50"
                                />

                            </div>
                        </div>
                    </section>

                    {/* ABOUT / CTA */}
                    <section id="about" className="px-6 pb-24">
                        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-700 px-8 py-16 text-center text-white md:px-16">

                            <h2 className="text-3xl font-bold md:text-4xl">
                                Your story deserves to be shared.
                            </h2>

                            <p className="mx-auto mt-5 max-w-xl leading-7 text-blue-100">
                                Join Social-App and start building meaningful
                                connections with people around you.
                            </p>

                            <Link
                                href="/register"
                                className="mt-8 inline-flex rounded-xl bg-white px-8 py-4 font-bold text-blue-700 transition hover:-translate-y-1 hover:bg-blue-50"
                            >
                                Join Social-App Today →
                            </Link>
                        </div>
                    </section>
                </main>

                {/* FOOTER */}
                <footer className="border-t border-gray-100 bg-gray-50 px-6 py-8">
                    <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">

                        <Link href="/" className="text-lg font-bold">
                            Social<span className="text-blue-600">App</span>
                        </Link>

                        <p className="text-sm text-gray-500">
                            © {new Date().getFullYear()} Social-App. All rights reserved.
                        </p>

                        <div className="flex gap-5 text-sm text-gray-500">
                            <Link href="/login" className="hover:text-blue-600">
                                Log In
                            </Link>

                            <Link href="/register" className="hover:text-blue-600">
                                Register
                            </Link>
                        </div>
                    </div>
                </footer>

            </div>
        </>
    );
}

function FeatureCard({
    icon,
    title,
    description,
    color,
}: {
    icon: string;
    title: string;
    description: string;
    color: string;
}) {
    return (
        <div className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">
            <div className={`flex h-14 w-14 items-center justify-center rounded-2xl text-2xl ${color}`}>
                {icon}
            </div>

            <h3 className="mt-6 text-xl font-bold">
                {title}
            </h3>

            <p className="mt-3 leading-7 text-gray-500">
                {description}
            </p>
        </div>
    );
}
