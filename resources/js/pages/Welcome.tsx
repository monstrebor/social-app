
interface Props {
    laravelVersion: string;
}

export default function Welcome({ laravelVersion }: Props) {
    return (
        <main className="flex min-h-screen flex-col items-center justify-center bg-slate-950 text-white">
            <h1 className="text-5xl font-bold">
                Welcome to Social-App
            </h1>

            <p className="mt-4 text-lg text-slate-300">
                Your Laravel Rust application is running!
            </p>

            <p className="mt-2 text-sm text-slate-400">
                Laravel Rust Version: {laravelVersion}
            </p>
        </main>
    );
}
