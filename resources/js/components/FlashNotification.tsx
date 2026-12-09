
import { useEffect, useState } from 'react';
import { usePage } from '@inertiajs/react';

type FlashData = {
    toast?: string;
};

export default function FlashNotification() {
    const page = usePage();

    // Flash is a sibling of props, not inside props.
    const flash = (page as unknown as { flash?: FlashData }).flash;

    const [visible, setVisible] = useState(false);

    useEffect(() => {
        if (!flash?.toast) {
            setVisible(false);
            return;
        }

        setVisible(true);

        const timer = window.setTimeout(() => {
            setVisible(false);
        }, 4000);

        return () => window.clearTimeout(timer);
    }, [flash?.toast]);

    if (!visible || !flash?.toast) {
        return null;
    }

    return (
        <div className="fixed right-5 top-5 z-[9999] w-[calc(100%-2rem)] max-w-sm">
            <div className="flex items-center gap-3 rounded-xl border border-green-200 bg-white p-4 shadow-xl">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-xl text-green-600">
                    ✓
                </div>

                <div className="flex-1">
                    <h3 className="font-bold text-gray-900">
                        Success!
                    </h3>

                    <p className="text-sm text-gray-600">
                        {flash.toast}
                    </p>
                </div>

                <button
                    type="button"
                    onClick={() => setVisible(false)}
                    className="text-gray-400 hover:text-gray-700"
                >
                    ✕
                </button>
            </div>
        </div>
    );
}
