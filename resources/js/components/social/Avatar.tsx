import { useState } from 'react';
import { getProfilePhotoUrl } from '@/utils/social/utils';

interface AvatarProps {
    initials: string;
    size?: 'normal' | 'large';
    src?: string | null;
}

export default function Avatar({
    initials,
    size = 'normal',
    src,
}: AvatarProps) {
    const [imageFailed, setImageFailed] = useState(false);

    const imageUrl = getProfilePhotoUrl(src);

    return (
        <div
            className={`flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-indigo-100 font-bold text-indigo-700 ${
                size === 'large'
                    ? 'h-10 w-10 text-sm sm:h-12 sm:w-12'
                    : 'h-9 w-9 text-xs sm:h-10 sm:w-10'
            }`}
        >
            {imageUrl && !imageFailed ? (
                <img
                    src={imageUrl}
                    alt="Profile"
                    className="h-full w-full object-cover"
                    onError={() => setImageFailed(true)}
                />
            ) : (
                initials
            )}
        </div>
    );
}
