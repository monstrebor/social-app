export function getStorageUrl(
    path: string | null | undefined,
): string | null {
    if (!path) return null;

    if (
        path.startsWith('http://') ||
        path.startsWith('https://')
    ) {
        return path;
    }

    let cleanPath = path.replace(/^\/+/, '');

    if (cleanPath.startsWith('storage/')) {
        cleanPath = cleanPath.substring('storage/'.length);
    }

    return `/storage/${cleanPath}`;
}

export function getProfileInitial(name: string): string {
    return name?.charAt(0).toUpperCase() || '?';
}
