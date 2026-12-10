
import { Head, Link } from '@inertiajs/react';

type ErrorPageProps = {
    error?: {
        status: number;
        message?: string;
    };
};

const errorDetails: Record<number, { title: string; description: string }> = {
    403: {
        title: 'Access denied',
        description: "Oops... You don't have permission to access this page.",
    },
    404: {
        title: 'Page not found',
        description: "Oops... The page you're looking for doesn't exist.",
    },
    419: {
        title: 'Page expired',
        description: 'Oops... Your session may have expired. Please try again.',
    },
    429: {
        title: 'Too many requests',
        description: "Whoa! You're making requests too quickly. Please slow down.",
    },
    500: {
        title: 'Server error',
        description: 'Oops... Something went wrong on our server.',
    },
    503: {
        title: 'Service unavailable',
        description: "We're currently unable to process your request.",
    },
};

export default function Error({ error }: ErrorPageProps) {
    const status = error?.status ?? 500;

    const details = errorDetails[status] ?? {
        title: 'Something went wrong',
        description: error?.message || 'An unexpected error occurred.',
    };

    return (
        <>
            <Head title={`${status} - ${details.title}`} />

            <main className="flex min-h-screen items-center justify-center bg-white px-6 py-12">
                <div className="mx-auto grid w-full max-w-6xl items-center gap-12 md:grid-cols-2">

                    {/* ERROR MESSAGE */}
                    <section className="order-2 text-center md:order-1 md:text-left">
                        <p className="text-8xl font-extrabold tracking-tight text-black sm:text-9xl">
                            {status}
                        </p>

                        <h1 className="mt-8 text-3xl font-medium text-gray-900 sm:text-4xl">
                            Oops...
                        </h1>

                        <h2 className="mt-2 text-2xl font-medium text-gray-700 sm:text-3xl">
                            {details.title}
                        </h2>

                        <p className="mt-5 max-w-md text-base leading-7 text-gray-500">
                            {details.description}
                        </p>

                        <div className="mt-8 flex flex-wrap justify-center gap-3 md:justify-start">
                            <Link
                                href="/"
                                className="rounded-xl bg-black px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-800"
                            >
                                Back to Home
                            </Link>

                            <button
                                type="button"
                                onClick={() => {
                                    if (window.history.length > 1) {
                                        window.history.back();
                                    } else {
                                        window.location.href = '/';
                                    }
                                }}
                                className="rounded-xl border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-100"
                            >
                                Go Back
                            </button>
                        </div>

                        <p className="mt-10 text-xs text-gray-400">
                            Social-App · Error {status}
                        </p>
                    </section>

                    {/* ROBOT ILLUSTRATION */}
                    <section className="order-1 flex justify-center md:order-2">
                        <svg
                            viewBox="0 0 420 460"
                            className="w-full max-w-md"
                            fill="none"
                            stroke="black"
                            strokeWidth="5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-label="A confused robot holding a broken cable"
                            role="img"
                        >
                            {/* Robot antenna */}
                            <path d="M170 78 Q145 35 175 20" />
                            <circle cx="175" cy="18" r="8" />

                            {/* Robot head */}
                            <path d="M105 105 L150 75 L300 95 L330 125 L325 225 L115 225 Z" />
                            <path d="M105 105 L325 125" />
                            <path d="M150 75 L150 105" />

                            {/* Ears */}
                            <rect x="82" y="130" width="28" height="65" rx="7" />
                            <rect x="325" y="135" width="30" height="65" rx="7" />

                            {/* Eyes */}
                            <ellipse cx="170" cy="155" rx="14" ry="18" />
                            <ellipse cx="270" cy="160" rx="14" ry="18" />
                            <circle cx="175" cy="160" r="3" fill="black" />
                            <circle cx="275" cy="165" r="3" fill="black" />

                            {/* Confused mouth */}
                            <path d="M175 198 Q205 180 230 198 Q255 210 280 195" />

                            {/* Neck */}
                            <path d="M155 225 L150 250 L285 250 L280 225" />
                            <path d="M160 235 L275 235" />

                            {/* Body */}
                            <path d="M115 250 L300 250 L325 375 L100 375 Z" />
                            <rect x="160" y="275" width="105" height="75" rx="5" />
                            <path d="M170 285 L255 285 L255 340 L170 340 Z" />
                            <circle cx="195" cy="310" r="13" />
                            <circle cx="230" cy="325" r="13" />
                            <circle cx="195" cy="310" r="4" fill="black" />
                            <circle cx="230" cy="325" r="4" fill="black" />

                            {/* Left arm */}
                            <path d="M115 265 Q55 245 45 295 L25 320" />
                            <path d="M45 295 L25 320" />
                            <path d="M15 310 L35 330 L15 345" />

                            {/* Right arm */}
                            <path d="M300 270 Q355 250 365 300 L390 320" />
                            <path d="M365 300 L390 320" />
                            <path d="M385 310 L405 320 L390 340" />

                            {/* Legs */}
                            <path d="M145 375 L135 415 L185 415 L195 375" />
                            <path d="M235 375 L245 415 L295 415 L285 375" />

                            {/* Feet */}
                            <path d="M125 415 L185 415 L195 440 L115 440 Z" />
                            <path d="M245 415 L305 415 L320 440 L240 440 Z" />

                            {/* Floating broken parts */}
                            <path d="M55 390 L35 395 L45 405 L60 400 Z" />
                            <path d="M350 385 L375 375 L385 390 L365 400 Z" />
                            <circle cx="365" cy="425" r="10" />
                            <path d="M25 100 L45 90 M350 65 L370 55 M355 230 L380 225" />
                        </svg>
                    </section>
                </div>
            </main>
        </>
    );
}
