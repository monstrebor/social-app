// Get the initials from a user's name.
export function getInitials(name: string): string {
    const initials = name
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .map((part) => part[0])
        .join('')
        .slice(0, 2)
        .toUpperCase();

    return initials || 'U';
}

// Get the correct profile photo URL.
export function getProfilePhotoUrl(
    photo: string | null | undefined,
): string | undefined {
    if (!photo) {
        return undefined;
    }

    const path = photo.trim();

    if (!path) {
        return undefined;
    }

    if (
        path.startsWith('http://') ||
        path.startsWith('https://') ||
        path.startsWith('blob:') ||
        path.startsWith('data:') ||
        path.startsWith('/storage/')
    ) {
        return path;
    }

    return `/storage/${path.replace(/^\/+/, '')}`;
}

// Get the correct post image URL.
export function getPostImageUrl(
    image: string | null | undefined,
): string | undefined {
    if (!image) {
        return undefined;
    }

    const path = image.trim();

    if (!path) {
        return undefined;
    }

    if (
        path.startsWith('http://') ||
        path.startsWith('https://') ||
        path.startsWith('blob:') ||
        path.startsWith('data:') ||
        path.startsWith('/storage/')
    ) {
        return path;
    }

    return `/storage/${path.replace(/^\/+/, '')}`;
}