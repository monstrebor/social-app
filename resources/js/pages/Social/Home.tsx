
import { Head, Link, router } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';
import FlashNotification from '@/components/FlashNotification';

type User = {
    id: number;
    name: string;
    email: string;
    profile_photo: string | null;
    cover_photo: string | null;
    bio: string | null;
};

type Post = {
    id: number;
    name: string;
    username: string;
    avatar: string;
    avatarPhoto?: string | null;
    imageUrl?: string | null;
    imageUrls?: string[];
    time: string;
    content: string;
    likes: number;
    comments: number;
    liked: boolean;
};

type HomeProps = {
    user: User;
    posts: Post[];
};

const suggestions = [
    { name: 'Emily Johnson', username: 'emilyj', avatar: 'EJ' },
    { name: 'Michael Brown', username: 'michaelb', avatar: 'MB' },
    { name: 'Olivia Davis', username: 'oliviad', avatar: 'OD' },
];

const trendingTopics = [
    ['#WebDevelopment', '2.4k posts'],
    ['#Technology', '1.8k posts'],
    ['#Programming', '1.2k posts'],
    ['#Community', '856 posts'],
];

function getInitials(name: string): string {
    return (
        name
            .trim()
            .split(/\s+/)
            .filter(Boolean)
            .map((part) => part[0])
            .join('')
            .slice(0, 2)
            .toUpperCase() || 'U'
    );
}

function getProfilePhotoUrl(
    photo: string | null | undefined,
): string | undefined {
    if (!photo) return undefined;

    if (/^(https?:\/\/|blob:|data:)/i.test(photo)) {
        return photo;
    }

    if (photo.startsWith('/storage/')) {
        return photo;
    }

    return `/storage/${photo.replace(/^\/+/, '')}`;
}

function getPostImageUrl(
    image: string | null | undefined,
): string | undefined {
    if (!image) return undefined;

    const path = image.trim();

    if (!path) return undefined;

    if (/^(https?:\/\/|blob:|data:)/i.test(path)) {
        return path;
    }

    if (path.startsWith('/storage/')) {
        return path;
    }

    return `/storage/${path.replace(/^\/+/, '')}`;
}

function Avatar({
    initials,
    size = 'normal',
    src,
}: {
    initials: string;
    size?: 'normal' | 'large';
    src?: string | null;
}) {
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
                    alt="Profile picture"
                    className="h-full w-full object-cover"
                    onError={() => setImageFailed(true)}
                />
            ) : (
                initials
            )}
        </div>
    );
}

function SidebarLink({
    icon,
    label,
    active = false,
    href = '#',
}: {
    icon: string;
    label: string;
    active?: boolean;
    href?: string;
}) {
    return (
        <Link
            href={href}
            className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition sm:gap-4 sm:px-4 ${
                active
                    ? 'bg-indigo-50 text-indigo-700'
                    : 'text-gray-500 hover:bg-gray-100 hover:text-gray-900'
            }`}
        >
            <span className="w-5 shrink-0 text-center text-lg">{icon}</span>
            <span>{label}</span>
        </Link>
    );
}

export default function Home({ user, posts: initialPosts }: HomeProps) {
    const [posts, setPosts] = useState<Post[]>(initialPosts ?? []);

    const [newPost, setNewPost] = useState('');
    const [postError, setPostError] = useState('');
    const [isPublishing, setIsPublishing] = useState(false);

    const [selectedPhotos, setSelectedPhotos] = useState<File[]>([]);
    const [photoPreviews, setPhotoPreviews] = useState<string[]>([]);

    const photoInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        setPosts(initialPosts ?? []);
    }, [initialPosts]);

    useEffect(() => {
        return () => {
            photoPreviews.forEach((preview) => {
                URL.revokeObjectURL(preview);
            });
        };
    }, [photoPreviews]);

    if (!user) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4">
                <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm">
                    <h1 className="text-lg font-bold text-red-600">
                        User data is missing
                    </h1>
                    <p className="mt-2 text-sm text-gray-500">
                        The backend did not provide the authenticated user.
                    </p>
                </div>
            </div>
        );
    }

    const initials = getInitials(user.name);
    const username = user.email.split('@')[0] || `user${user.id}`;

    const handlePhotoChange = (
        event: React.ChangeEvent<HTMLInputElement>,
    ) => {
        const files = Array.from(event.target.files ?? []);

        if (!files.length) return;

        const allowedTypes = [
            'image/jpeg',
            'image/png',
            'image/webp',
        ];

        const maxFileSize = 10 * 1024 * 1024;
        const remainingSlots = 10 - selectedPhotos.length;

        const validFiles: File[] = [];
        let errorMessage = '';

        for (const file of files) {
            if (selectedPhotos.length + validFiles.length >= 10) {
                errorMessage = 'You can upload a maximum of 10 images per post.';
                break;
            }

            if (!allowedTypes.includes(file.type)) {
                errorMessage = `${file.name} is not a supported image.`;
                continue;
            }

            if (file.size > maxFileSize) {
                errorMessage = `${file.name} exceeds the 10 MB limit.`;
                continue;
            }

            if (validFiles.length < remainingSlots) {
                validFiles.push(file);
            }
        }

        if (validFiles.length > 0) {
            setSelectedPhotos((previous) => [
                ...previous,
                ...validFiles,
            ]);

            setPhotoPreviews((previous) => [
                ...previous,
                ...validFiles.map((file) => URL.createObjectURL(file)),
            ]);
        }

        setPostError(errorMessage);
        event.target.value = '';
    };

    const removeSelectedPhoto = (index: number) => {
        const previewToRemove = photoPreviews[index];

        if (previewToRemove) {
            URL.revokeObjectURL(previewToRemove);
        }

        setSelectedPhotos((previous) =>
            previous.filter((_, i) => i !== index),
        );

        setPhotoPreviews((previous) =>
            previous.filter((_, i) => i !== index),
        );
    };

    const toggleLike = (postId: number) => {
        setPosts((currentPosts) =>
            currentPosts.map((post) =>
                post.id === postId
                    ? {
                          ...post,
                          liked: !post.liked,
                          likes: post.liked
                              ? post.likes - 1
                              : post.likes + 1,
                      }
                    : post,
            ),
        );
    };

    // PUBLISH POST WITH MULTIPLE IMAGES
    const publishPost = () => {
        const content = newPost.trim();

        if ((!content && selectedPhotos.length === 0) || isPublishing) {
            return;
        }

        setPostError('');
        setIsPublishing(true);

        console.log('POST UPLOAD DEBUG:', {
            content,
            selectedPhotoCount: selectedPhotos.length,
            selectedPhotos: selectedPhotos.map((photo) => ({
                name: photo.name,
                size: photo.size,
                type: photo.type,
            })),
        });

        router.post(
            '/posts',
            {
                content,
                photos: selectedPhotos,
            },
            {
                forceFormData: true,
                preserveScroll: true,

                onSuccess: () => {
                    console.log('POST UPLOAD SUCCESS');

                    setNewPost('');
                    setSelectedPhotos([]);

                    setPhotoPreviews((previous) => {
                        previous.forEach((preview) => {
                            URL.revokeObjectURL(preview);
                        });

                        return [];
                    });

                    if (photoInputRef.current) {
                        photoInputRef.current.value = '';
                    }
                },

                onError: (errors) => {
                    console.error('POST UPLOAD ERRORS:', errors);

                    setPostError(
                        errors.content ||
                            errors.photos ||
                            'Unable to publish your post. Check the browser console and server logs.',
                    );
                },

                onFinish: () => {
                    setIsPublishing(false);
                },
            },
        );
    };

    const handleLogout = () => {
        router.post('/logout');
    };

    return (
        <>
            <Head title="Home" />
            <FlashNotification />

            <div className="min-h-screen overflow-x-hidden bg-gray-50 text-gray-900">
                {/* TOP NAVBAR */}
                <header className="sticky top-0 z-30 border-b border-gray-200 bg-white">
                    <div className="mx-auto flex h-16 max-w-[1500px] items-center justify-between gap-3 px-3 sm:px-6">
                        <Link href="/home" className="flex shrink-0 items-center gap-2 sm:gap-3">
                            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-lg font-bold text-white sm:h-10 sm:w-10 sm:text-xl">
                                S
                            </div>
                            <span className="text-lg font-bold tracking-tight sm:text-xl">
                                Social<span className="text-indigo-600">App</span>
                            </span>
                        </Link>

                        <div className="hidden max-w-md flex-1 px-4 md:block lg:px-8">
                            <div className="flex items-center gap-3 rounded-xl bg-gray-100 px-4 py-2.5">
                                <span className="text-gray-400">⌕</span>
                                <input
                                    type="text"
                                    placeholder="Search Social-App..."
                                    className="w-full border-0 bg-transparent text-sm outline-none placeholder:text-gray-400 focus:ring-0"
                                />
                            </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
                            <button
                                type="button"
                                className="relative flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-lg transition hover:bg-gray-200 sm:h-10 sm:w-10"
                                aria-label="Notifications"
                            >
                                ♧
                                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
                            </button>

                            <Link href="/profile" aria-label="My profile">
                                <Avatar initials={initials} src={user.profile_photo} />
                            </Link>
                        </div>
                    </div>
                </header>

                {/* MOBILE SEARCH */}
                <div className="border-b border-gray-200 bg-white px-3 py-3 md:hidden">
                    <div className="flex items-center gap-3 rounded-xl bg-gray-100 px-4 py-2.5">
                        <span className="text-gray-400">⌕</span>
                        <input
                            type="text"
                            placeholder="Search Social-App..."
                            className="w-full border-0 bg-transparent text-sm outline-none placeholder:text-gray-400 focus:ring-0"
                        />
                    </div>
                </div>

                {/* MOBILE NAVIGATION */}
                <nav className="sticky top-16 z-20 border-b border-gray-200 bg-white px-2 py-2 lg:hidden">
                    <div className="mx-auto flex max-w-[1500px] items-center gap-1 overflow-x-auto">
                        <Link href="/home" className="shrink-0 rounded-lg bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-700">
                            ⌂ Home
                        </Link>
                        <Link href="/profile" className="shrink-0 rounded-lg px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100">
                            ◎ Profile
                        </Link>
                        <a href="#explore" className="shrink-0 rounded-lg px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100">
                            ⌕ Explore
                        </a>
                        <a href="#notifications" className="shrink-0 rounded-lg px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100">
                            ♡ Notifications
                        </a>
                        <button type="button" onClick={handleLogout} className="shrink-0 rounded-lg px-4 py-2 text-sm font-medium text-red-500 hover:bg-red-50">
                            ↪ Logout
                        </button>
                    </div>
                </nav>

                {/* MAIN LAYOUT */}
                <div className="mx-auto grid max-w-[1500px] grid-cols-1 gap-4 px-3 py-4 sm:gap-6 sm:px-6 sm:py-6 lg:grid-cols-[220px_minmax(0,1fr)] xl:grid-cols-[240px_minmax(0,1fr)_300px]">
                    {/* LEFT SIDEBAR */}
                    <aside className="hidden lg:block">
                        <div className="sticky top-24 space-y-6">
                            <div className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-5">
                                <div className="flex items-center gap-3">
                                    <Avatar initials={initials} size="large" src={user.profile_photo} />
                                    <div className="min-w-0">
                                        <h2 className="truncate text-sm font-bold">{user.name}</h2>
                                        <p className="truncate text-xs text-gray-500">@{username}</p>
                                    </div>
                                </div>

                                <div className="mt-5 border-t border-gray-100 pt-4">
                                    <div className="grid grid-cols-2 text-center">
                                        <div>
                                            <p className="font-bold">120</p>
                                            <p className="text-xs text-gray-500">Followers</p>
                                        </div>
                                        <div>
                                            <p className="font-bold">85</p>
                                            <p className="text-xs text-gray-500">Following</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <nav className="space-y-1">
                                <p className="mb-3 px-4 text-xs font-bold uppercase tracking-wider text-gray-400">Menu</p>
                                <SidebarLink icon="⌂" label="Home" active href="/home" />
                                <SidebarLink icon="◎" label="My Profile" href="/profile" />
                                <SidebarLink icon="⌕" label="Explore" href="#explore" />
                                <SidebarLink icon="♡" label="Notifications" href="#notifications" />
                                <SidebarLink icon="✉" label="Messages" />
                                <SidebarLink icon="▣" label="Bookmarks" />
                            </nav>

                            <div className="space-y-1 border-t border-gray-200 pt-4">
                                <SidebarLink icon="⚙" label="Settings" />
                                <button
                                    type="button"
                                    onClick={handleLogout}
                                    className="flex w-full items-center gap-4 rounded-xl px-4 py-3 text-left text-sm font-medium text-red-500 transition hover:bg-red-50"
                                >
                                    <span className="w-5 text-center text-lg">↪</span>
                                    Logout
                                </button>
                            </div>
                        </div>
                    </aside>

                    {/* CENTER FEED */}
                    <main className="min-w-0 space-y-4 sm:space-y-6">
                        <section className="rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 p-5 text-white shadow-sm sm:p-8">
                            <p className="text-sm text-indigo-100">Welcome back, {user.name}!</p>
                            <h1 className="mt-1 text-xl font-bold sm:text-3xl">What's happening today?</h1>
                            <p className="mt-2 max-w-lg text-sm leading-6 text-indigo-100">
                                Connect with people, share your thoughts, and discover what's happening in your community.
                            </p>
                        </section>

                        {/* CREATE POST */}
                        <section className="rounded-2xl border border-gray-200 bg-white p-3 shadow-sm sm:p-5">
                            <div className="flex min-w-0 gap-2 sm:gap-3">
                                <Avatar initials={initials} size="large" src={user.profile_photo} />

                                <div className="min-w-0 flex-1">
                                    <textarea
                                        value={newPost}
                                        onChange={(event) => setNewPost(event.target.value)}
                                        placeholder="What's on your mind?"
                                        rows={3}
                                        maxLength={5000}
                                        className="w-full resize-none rounded-xl border-0 bg-gray-50 p-3 text-sm outline-none transition placeholder:text-gray-400 focus:bg-gray-100 focus:ring-2 focus:ring-indigo-100 sm:p-4"
                                    />

                                    {/* MULTIPLE IMAGE PREVIEWS */}
                                    {photoPreviews.length > 0 && (
                                        <div className="mt-3">
                                            <div className="mb-2 flex items-center justify-between">
                                                <p className="text-xs font-semibold text-gray-500">
                                                    Selected photos ({photoPreviews.length}/10)
                                                </p>
                                            </div>

                                            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                                                {photoPreviews.map((preview, index) => (
                                                    <div
                                                        key={`${preview}-${index}`}
                                                        className="group relative aspect-square overflow-hidden rounded-xl bg-gray-100"
                                                    >
                                                        <img
                                                            src={preview}
                                                            alt={`Selected image ${index + 1}`}
                                                            className="h-full w-full object-cover"
                                                        />

                                                        <button
                                                            type="button"
                                                            onClick={() => removeSelectedPhoto(index)}
                                                            aria-label={`Remove image ${index + 1}`}
                                                            className="absolute right-2 top-2 rounded-full bg-black/70 px-3 py-1 text-sm text-white transition hover:bg-black"
                                                        >
                                                            ✕
                                                        </button>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {postError && (
                                        <p className="mt-2 text-sm text-red-500">{postError}</p>
                                    )}

                                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                                        <div className="flex flex-wrap gap-1 sm:gap-2">
                                            <input
                                                ref={photoInputRef}
                                                type="file"
                                                name="photos"
                                                accept="image/jpeg,image/png,image/webp"
                                                multiple
                                                className="hidden"
                                                onChange={handlePhotoChange}
                                            />

                                            <button
                                                type="button"
                                                onClick={() => photoInputRef.current?.click()}
                                                disabled={selectedPhotos.length >= 10}
                                                className="rounded-lg px-2 py-2 text-xs text-gray-500 hover:bg-gray-100 disabled:opacity-40 sm:px-3 sm:text-sm"
                                            >
                                                ▧ Photo {selectedPhotos.length > 0 && `(${selectedPhotos.length})`}
                                            </button>

                                            <button
                                                type="button"
                                                className="rounded-lg px-2 py-2 text-xs text-gray-500 hover:bg-gray-100 sm:px-3 sm:text-sm"
                                            >
                                                ☺ Feeling
                                            </button>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={publishPost}
                                            disabled={
                                                (!newPost.trim() && selectedPhotos.length === 0) ||
                                                isPublishing
                                            }
                                            className="rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40 sm:px-6 sm:text-sm"
                                        >
                                            {isPublishing ? 'Publishing...' : 'Publish Post'}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* FEED FILTER */}
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <h2 className="text-lg font-bold">Your Feed</h2>
                            <button
                                type="button"
                                className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs font-medium text-gray-600 hover:bg-gray-50"
                            >
                                Latest Posts ↓
                            </button>
                        </div>

                        {/* POSTS */}
                        {posts.map((post) => {
                            const imagePaths = post.imageUrls?.length
                                ? post.imageUrls
                                : post.imageUrl
                                  ? [post.imageUrl]
                                  : [];

                            const postImageUrls = imagePaths
                                .map((path) => getPostImageUrl(path))
                                .filter((url): url is string => Boolean(url));

                            const visibleImages = postImageUrls.slice(0, 4);

                            return (
                                <article
                                    key={post.id}
                                    className="min-w-0 rounded-2xl border border-gray-200 bg-white p-3 shadow-sm sm:p-5"
                                >
                                    {/* POST HEADER */}
                                    <div className="flex min-w-0 items-start justify-between gap-2">
                                        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                                            <Avatar initials={post.avatar} src={post.avatarPhoto} />

                                            <div className="min-w-0">
                                                <h3 className="truncate text-sm font-bold">{post.name}</h3>
                                                <p className="break-words text-xs text-gray-500">
                                                    @{post.username} · {post.time}
                                                </p>
                                            </div>
                                        </div>

                                        <button
                                            type="button"
                                            className="shrink-0 rounded-lg px-2 py-1 text-xl text-gray-400 hover:bg-gray-100"
                                            aria-label="Post options"
                                        >
                                            ···
                                        </button>
                                    </div>

                                    {/* POST CONTENT */}
                                    {post.content && (
                                        <p className="mt-4 whitespace-pre-wrap break-words text-sm leading-7 text-gray-700">
                                            {post.content}
                                        </p>
                                    )}

                                    {/* MULTIPLE POST IMAGES */}
                                    {visibleImages.length > 0 && (
                                        <div
                                            className={`mt-3 grid gap-1 overflow-hidden rounded-xl bg-gray-100 ${
                                                visibleImages.length === 1
                                                    ? 'grid-cols-1'
                                                    : 'grid-cols-2'
                                            }`}
                                        >
                                            {visibleImages.map((imageUrl, index) => (
                                                <div
                                                    key={`${post.id}-${index}`}
                                                    className={`relative min-w-0 overflow-hidden bg-gray-100 ${
                                                        visibleImages.length === 1
                                                            ? 'max-h-[600px]'
                                                            : 'aspect-square'
                                                    }`}
                                                >
                                                    <img
                                                        src={imageUrl}
                                                        alt={`Photo ${index + 1} shared by ${post.name}`}
                                                        className={`block h-full w-full ${
                                                            visibleImages.length === 1
                                                                ? 'max-h-[600px] object-contain'
                                                                : 'object-cover'
                                                        }`}
                                                        loading="lazy"
                                                        onError={() => {
                                                            console.error('Post image failed:', imageUrl);
                                                        }}
                                                    />

                                                    {postImageUrls.length > 4 && index === 3 && (
                                                        <div className="absolute inset-0 flex items-center justify-center bg-black/60 text-3xl font-bold text-white">
                                                            +{postImageUrls.length - 4}
                                                        </div>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    <div className="mt-5 flex items-center justify-between gap-2 border-b border-gray-100 pb-3 text-xs text-gray-500">
                                        <span>♡ {post.likes} likes</span>
                                        <span>{post.comments} comments</span>
                                    </div>

                                    {/* POST ACTIONS */}
                                    <div className="mt-2 flex items-center gap-1 sm:gap-2">
                                        <button
                                            type="button"
                                            onClick={() => toggleLike(post.id)}
                                            className={`flex min-w-0 flex-1 items-center justify-center gap-1 rounded-xl py-2.5 text-xs font-medium transition hover:bg-gray-50 sm:gap-2 sm:text-sm ${
                                                post.liked ? 'text-red-500' : 'text-gray-500'
                                            }`}
                                        >
                                            {post.liked ? '♥' : '♡'} Like
                                        </button>

                                        <button
                                            type="button"
                                            className="flex min-w-0 flex-1 items-center justify-center gap-1 rounded-xl py-2.5 text-xs font-medium text-gray-500 transition hover:bg-gray-50 sm:gap-2 sm:text-sm"
                                        >
                                            ◯ Comment
                                        </button>

                                        <button
                                            type="button"
                                            className="flex min-w-0 flex-1 items-center justify-center gap-1 rounded-xl py-2.5 text-xs font-medium text-gray-500 transition hover:bg-gray-50 sm:gap-2 sm:text-sm"
                                        >
                                            ↗ Share
                                        </button>
                                    </div>
                                </article>
                            );
                        })}

                        {/* EMPTY FEED */}
                        {posts.length === 0 && (
                            <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center">
                                <div className="text-4xl">📝</div>
                                <h3 className="mt-3 font-bold text-gray-900">No posts yet</h3>
                                <p className="mt-1 text-sm text-gray-500">
                                    Be the first to share something with your community.
                                </p>
                            </div>
                        )}
                    </main>

                    {/* RIGHT SIDEBAR */}
                    <aside className="hidden min-w-0 lg:col-span-2 lg:block xl:col-span-1">
                        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 xl:sticky xl:top-24 xl:grid-cols-1">
                            <section className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
                                <div className="mb-5 flex items-center justify-between gap-2">
                                    <h2 className="font-bold">People to Follow</h2>
                                    <button
                                        type="button"
                                        className="shrink-0 text-xs font-semibold text-indigo-600 hover:text-indigo-800"
                                    >
                                        See all
                                    </button>
                                </div>

                                <div className="space-y-5">
                                    {suggestions.map((person) => (
                                        <div
                                            key={person.username}
                                            className="flex min-w-0 items-center gap-3"
                                        >
                                            <Avatar initials={person.avatar} />
                                            <div className="min-w-0 flex-1">
                                                <p className="truncate text-sm font-semibold">{person.name}</p>
                                                <p className="truncate text-xs text-gray-500">@{person.username}</p>
                                            </div>
                                            <button
                                                type="button"
                                                className="shrink-0 rounded-lg bg-indigo-50 px-3 py-2 text-xs font-semibold text-indigo-700 hover:bg-indigo-100"
                                            >
                                                Follow
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            <section
                                id="explore"
                                className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5"
                            >
                                <h2 className="mb-4 font-bold">Trending Topics</h2>
                                <div className="space-y-4">
                                    {trendingTopics.map(([topic, count]) => (
                                        <a href="#" key={topic} className="block">
                                            <p className="break-words text-sm font-semibold text-indigo-600">{topic}</p>
                                            <p className="mt-1 text-xs text-gray-400">{count}</p>
                                        </a>
                                    ))}
                                </div>
                            </section>

                            <div className="px-2 text-xs leading-6 text-gray-400 lg:col-span-2 xl:col-span-1">
                                <p>About · Privacy · Terms · Help</p>
                                <p className="mt-2">© 2026 Social-App. All rights reserved.</p>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </>
    );
}