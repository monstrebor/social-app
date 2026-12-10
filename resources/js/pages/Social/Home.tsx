import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';
import FlashNotification from '@/components/FlashNotification';

type Post = {
    id: number;
    name: string;
    username: string;
    avatar: string;
    time: string;
    content: string;
    likes: number;
    comments: number;
    liked: boolean;
};

const initialPosts: Post[] = [
    {
        id: 1,
        name: 'Alex Morgan',
        username: 'alexmorgan',
        avatar: 'AM',
        time: '15 minutes ago',
        content:
            'Just started building my new project! Excited to share my progress with everyone. What are you working on today?',
        likes: 24,
        comments: 8,
        liked: false,
    },
    {
        id: 2,
        name: 'Sophia Williams',
        username: 'sophiaw',
        avatar: 'SW',
        time: '1 hour ago',
        content:
            'A little reminder: progress is still progress, no matter how small. Keep learning, keep growing, and never stop believing in yourself!',
        likes: 42,
        comments: 12,
        liked: false,
    },
    {
        id: 3,
        name: 'Daniel Carter',
        username: 'danielcarter',
        avatar: 'DC',
        time: '3 hours ago',
        content:
            'Spent the afternoon learning something new. It is amazing how much you can accomplish when you stay consistent.',
        likes: 17,
        comments: 3,
        liked: false,
    },
];

const suggestions = [
    { name: 'Emily Johnson', username: 'emilyj', avatar: 'EJ' },
    { name: 'Michael Brown', username: 'michaelb', avatar: 'MB' },
    { name: 'Olivia Davis', username: 'oliviad', avatar: 'OD' },
];

function Avatar({
    initials,
    size = 'normal',
}: {
    initials: string;
    size?: 'normal' | 'large';
}) {
    return (
        <div
            className={`flex shrink-0 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-700 ${
                size === 'large' ? 'h-12 w-12 text-sm' : 'h-10 w-10 text-xs'
            }`}
        >
            {initials}
        </div>
    );
}

function SidebarLink({
    icon,
    label,
    active = false,
}: {
    icon: string;
    label: string;
    active?: boolean;
}) {
    return (
        <a
            href="#"
            className={`flex items-center gap-4 rounded-xl px-4 py-3 text-sm font-medium transition ${
                active
                    ? 'bg-indigo-50 text-indigo-700'
                    : 'text-gray-500 hover:bg-gray-100 hover:text-gray-900'
            }`}
        >
            <span className="w-5 text-center text-lg">{icon}</span>
            {label}
        </a>
    );
}

export default function Home() {
    const [posts, setPosts] = useState<Post[]>(initialPosts);
    const [newPost, setNewPost] = useState('');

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

    const publishPost = () => {
        if (!newPost.trim()) return;

        const post: Post = {
            id: Date.now(),
            name: 'Your Name',
            username: 'yourusername',
            avatar: 'YN',
            time: 'Just now',
            content: newPost.trim(),
            likes: 0,
            comments: 0,
            liked: false,
        };

        setPosts((currentPosts) => [post, ...currentPosts]);
        setNewPost('');
    };

    return (
        <>
            <Head title="Home" />
<FlashNotification />
            <div className="min-h-screen bg-gray-50 text-gray-900">
                {/* TOP NAVBAR */}
                <header className="sticky top-0 z-30 border-b border-gray-200 bg-white">
                    <div className="mx-auto flex h-16 max-w-[1500px] items-center justify-between px-4 sm:px-6">
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-xl font-bold text-white">
                                S
                            </div>
                            <span className="text-xl font-bold tracking-tight">
                                Social<span className="text-indigo-600">App</span>
                            </span>
                        </div>

                        <div className="hidden w-full max-w-md px-8 md:block">
                            <div className="flex items-center gap-3 rounded-xl bg-gray-100 px-4 py-2.5">
                                <span className="text-gray-400">⌕</span>
                                <input
                                    type="text"
                                    placeholder="Search Social-App..."
                                    className="w-full border-0 bg-transparent text-sm outline-none placeholder:text-gray-400 focus:ring-0"
                                />
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <button
                                type="button"
                                className="relative flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-lg hover:bg-gray-200"
                                aria-label="Notifications"
                            >
                                ♧
                                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
                            </button>

                            <Avatar initials="YN" />
                        </div>
                    </div>
                </header>

                {/* MAIN LAYOUT */}
                <div className="mx-auto grid max-w-[1500px] grid-cols-1 gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[240px_minmax(0,1fr)_300px]">

                    {/* LEFT SIDEBAR */}
                    <aside className="hidden lg:block">
                        <div className="sticky top-24 space-y-6">
                            <div className="rounded-2xl border border-gray-200 bg-white p-5">
                                <div className="flex items-center gap-3">
                                    <Avatar initials="YN" size="large" />
                                    <div className="min-w-0">
                                        <h2 className="truncate text-sm font-bold">
                                            Your Name
                                        </h2>
                                        <p className="text-xs text-gray-500">
                                            @yourusername
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-5 grid grid-cols-2 border-t border-gray-100 pt-4 text-center">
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
                            <nav className="space-y-1">
                                <p className="mb-3 px-4 text-xs font-bold uppercase tracking-wider text-gray-400">
                                    Menu
                                </p>

                                <SidebarLink icon="⌂" label="Home" active />

                                <a
                                    href="/profile"
                                    className="flex items-center gap-4 rounded-xl px-4 py-3 text-sm font-medium text-gray-600 transition hover:bg-gray-100"
                                >
                                    <span className="w-5 text-center text-lg">◎</span>
                                    My Profile
                                </a>

                                <SidebarLink icon="⌕" label="Explore" />
                                <SidebarLink icon="♡" label="Notifications" />
                                <SidebarLink icon="✉" label="Messages" />
                                <SidebarLink icon="▣" label="Bookmarks" />
                            </nav>

                            <div className="space-y-1 border-t border-gray-200 pt-4">
                                <SidebarLink icon="⚙" label="Settings" />
                                <button
                                    type="button"
                                    onClick={() => router.post('/logout')}
                                    className="flex w-full items-center gap-4 rounded-xl px-4 py-3 text-left text-sm font-medium text-red-500 transition hover:bg-red-50"
                                >
                                    <span className="w-5 text-center text-lg">↪</span>
                                    Logout
                                </button>
                            </div>
                        </div>
                    </aside>

                    {/* CENTER FEED */}
                    <main className="min-w-0 space-y-6">

                        {/* WELCOME MESSAGE */}
                        <section className="rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 p-6 text-white shadow-sm sm:p-8">
                            <p className="text-sm text-indigo-100">
                                Welcome back!
                            </p>
                            <h1 className="mt-1 text-2xl font-bold sm:text-3xl">
                                What's happening today?
                            </h1>
                            <p className="mt-2 max-w-lg text-sm text-indigo-100">
                                Connect with people, share your thoughts, and
                                discover what's happening in your community.
                            </p>
                        </section>

                        {/* CREATE POST */}
                        <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                            <div className="flex gap-3">
                                <Avatar initials="YN" size="large" />

                                <div className="min-w-0 flex-1">
                                    <textarea
                                        value={newPost}
                                        onChange={(event) =>
                                            setNewPost(event.target.value)
                                        }
                                        placeholder="What's on your mind?"
                                        rows={3}
                                        className="w-full resize-none rounded-xl border-0 bg-gray-50 p-4 text-sm outline-none transition placeholder:text-gray-400 focus:bg-gray-100 focus:ring-2 focus:ring-indigo-100"
                                    />

                                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                                        <div className="flex gap-2">
                                            <button
                                                type="button"
                                                className="rounded-lg px-3 py-2 text-sm text-gray-500 hover:bg-gray-100"
                                            >
                                                ▧ Photo
                                            </button>
                                            <button
                                                type="button"
                                                className="rounded-lg px-3 py-2 text-sm text-gray-500 hover:bg-gray-100"
                                            >
                                                ☺ Feeling
                                            </button>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={publishPost}
                                            disabled={!newPost.trim()}
                                            className="rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40"
                                        >
                                            Publish Post
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* FEED FILTER */}
                        <div className="flex items-center justify-between">
                            <h2 className="text-lg font-bold">Your Feed</h2>
                            <button
                                type="button"
                                className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs font-medium text-gray-600 hover:bg-gray-50"
                            >
                                Latest Posts ↓
                            </button>
                        </div>

                        {/* POSTS */}
                        {posts.map((post) => (
                            <article
                                key={post.id}
                                className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"
                            >
                                <div className="flex items-start justify-between">
                                    <div className="flex items-center gap-3">
                                        <Avatar initials={post.avatar} />
                                        <div>
                                            <h3 className="text-sm font-bold">
                                                {post.name}
                                            </h3>
                                            <p className="text-xs text-gray-500">
                                                @{post.username} · {post.time}
                                            </p>
                                        </div>
                                    </div>

                                    <button
                                        type="button"
                                        className="rounded-lg px-3 py-1 text-xl text-gray-400 hover:bg-gray-100"
                                        aria-label="Post options"
                                    >
                                        ···
                                    </button>
                                </div>

                                <p className="mt-4 whitespace-pre-wrap text-sm leading-7 text-gray-700">
                                    {post.content}
                                </p>

                                <div className="mt-5 flex items-center justify-between border-b border-gray-100 pb-3 text-xs text-gray-500">
                                    <span>♡ {post.likes} likes</span>
                                    <span>{post.comments} comments</span>
                                </div>

                                <div className="mt-2 flex items-center gap-2">
                                    <button
                                        type="button"
                                        onClick={() => toggleLike(post.id)}
                                        className={`flex flex-1 items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-medium transition hover:bg-gray-50 ${
                                            post.liked
                                                ? 'text-red-500'
                                                : 'text-gray-500'
                                        }`}
                                    >
                                        {post.liked ? '♥' : '♡'} Like
                                    </button>

                                    <button
                                        type="button"
                                        className="flex flex-1 items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-medium text-gray-500 transition hover:bg-gray-50"
                                    >
                                        ◯ Comment
                                    </button>

                                    <button
                                        type="button"
                                        className="flex flex-1 items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-medium text-gray-500 transition hover:bg-gray-50"
                                    >
                                        ↗ Share
                                    </button>
                                </div>
                            </article>
                        ))}
                    </main>

                    {/* RIGHT SIDEBAR */}
                    <aside className="hidden xl:block">
                        <div className="sticky top-24 space-y-6">

                            {/* PEOPLE TO FOLLOW */}
                            <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                                <div className="mb-5 flex items-center justify-between">
                                    <h2 className="font-bold">People to Follow</h2>
                                    <button
                                        type="button"
                                        className="text-xs font-semibold text-indigo-600 hover:text-indigo-800"
                                    >
                                        See all
                                    </button>
                                </div>

                                <div className="space-y-5">
                                    {suggestions.map((person) => (
                                        <div
                                            key={person.username}
                                            className="flex items-center gap-3"
                                        >
                                            <Avatar initials={person.avatar} />
                                            <div className="min-w-0 flex-1">
                                                <p className="truncate text-sm font-semibold">
                                                    {person.name}
                                                </p>
                                                <p className="text-xs text-gray-500">
                                                    @{person.username}
                                                </p>
                                            </div>
                                            <button
                                                type="button"
                                                className="rounded-lg bg-indigo-50 px-3 py-2 text-xs font-semibold text-indigo-700 hover:bg-indigo-100"
                                            >
                                                Follow
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            {/* TRENDING */}
                            <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                                <h2 className="mb-4 font-bold">Trending Topics</h2>

                                <div className="space-y-4">
                                    {[
                                        ['#WebDevelopment', '2.4k posts'],
                                        ['#Technology', '1.8k posts'],
                                        ['#Programming', '1.2k posts'],
                                        ['#Community', '856 posts'],
                                    ].map(([topic, count]) => (
                                        <a
                                            href="#"
                                            key={topic}
                                            className="block"
                                        >
                                            <p className="text-sm font-semibold text-indigo-600">
                                                {topic}
                                            </p>
                                            <p className="mt-1 text-xs text-gray-400">
                                                {count}
                                            </p>
                                        </a>
                                    ))}
                                </div>
                            </section>

                            {/* FOOTER */}
                            <div className="px-2 text-xs leading-6 text-gray-400">
                                <p>
                                    About · Privacy · Terms · Help
                                </p>
                                <p className="mt-2">
                                    © 2026 Social-App. All rights reserved.
                                </p>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </>
    );
}
