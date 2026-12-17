interface WelcomeBannerProps {
    userName: string;
}

export default function WelcomeBanner({ userName }: WelcomeBannerProps) {
    return (
        <section className="rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 p-5 text-white shadow-sm sm:p-8">
            <p className="text-sm text-indigo-100">
                Welcome back, {userName}!
            </p>

            <h1 className="mt-1 text-xl font-bold sm:text-3xl">
                What's happening today?
            </h1>

            <p className="mt-2 max-w-lg text-sm leading-6 text-indigo-100">
                Connect with people, share your thoughts, and discover what's
                happening in your community.
            </p>
        </section>
    );
}
