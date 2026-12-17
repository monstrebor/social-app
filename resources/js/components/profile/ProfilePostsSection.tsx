
import { Link } from '@inertiajs/react';
import { useEffect, useState } from 'react';

import PostCard from '@/components/social/feed/PostCard';

import type { ProfileUser, ProfilePost } from '@/types/profile/types';
import type { Post } from '@/types/social/types';

import { getProfileInitial } from '@/utils/profile/utils';

interface ProfilePostsSectionProps {
    user: ProfileUser;
    posts: ProfilePost[];
    profilePhotoUrl: string | null;
    openPhotoModal: () => void;
}

export default function ProfilePostsSection({
    user,
    posts,
    profilePhotoUrl,
    openPhotoModal,
}: ProfilePostsSectionProps) {
    const initial = getProfileInitial(user.name);

    // Convert profile posts into the existing Home Post format.
    const convertPosts = (profilePosts: ProfilePost[]): Post[] => {
        return profilePosts.map((post) => ({
            id: post.id,
            name: post.name,
            username: post.username,
            avatar: post.avatar,
            avatarPhoto: post.avatarPhoto,
            imageUrl: null,
            imageUrls: post.imageUrls ?? [],
            time: post.time,
            content: post.content,
            likes: post.likes,
            comments: post.comments,
            liked: post.liked,
        }));
    };

    const [profilePosts, setProfilePosts] = useState<Post[]>(
        () => convertPosts(posts)
    );

    // Update the displayed posts when Inertia provides new props.
    useEffect(() => {
        setProfilePosts(convertPosts(posts));
    }, [posts]);

    // Optimistic like update (local UI only).
    const handleToggleLike = (postId: number) => {
        setProfilePosts((previousPosts) =>
            previousPosts.map((post) => {
                if (post.id !== postId) {
                    return post;
                }

                const liked = !post.liked;

                return {
                    ...post,
                    liked,
                    likes: liked
                        ? post.likes + 1
                        : Math.max(0, post.likes - 1),
                };
            })
        );
    };

    return (
        <section
            id="posts"
            className="min-w-0 space-y-5 lg:col-span-3"
        >
            {/* POSTS HEADER AND CREATE POST */}
            <div className="rounded-xl bg-white p-4 shadow-sm sm:p-5">
                <h2 className="text-lg font-bold">
                    Posts
                </h2>

                <div className="mt-4 flex min-w-0 items-center gap-3">
                    <button
                        type="button"
                        onClick={openPhotoModal}
                        aria-label="Change profile picture"
                        className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-gray-200 font-bold"
                    >
                        {profilePhotoUrl ? (
                            <img
                                src={profilePhotoUrl}
                                alt="Profile"
                                className="h-full w-full object-cover"
                            />
                        ) : (
                            initial
                        )}
                    </button>

                    <Link
                        href="/home"
                        className="min-w-0 flex-1 rounded-full bg-gray-100 px-4 py-3 text-sm text-gray-500 transition hover:bg-gray-200 sm:px-5"
                    >
                        What's on your mind, {user.name}?
                    </Link>
                </div>
            </div>

            {/* USER POSTS */}
            {profilePosts.length > 0 ? (
                <div className="space-y-5">
                    {profilePosts.map((post) => (
                        <PostCard
                            key={post.id}
                            post={post}
                            onToggleLike={handleToggleLike}
                        />
                    ))}
                </div>
            ) : (
                /* EMPTY POSTS */
                <div className="rounded-xl bg-white px-4 py-12 text-center shadow-sm sm:px-5 sm:py-14">
                    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gray-100 text-4xl">
                        📝
                    </div>

                    <h3 className="mt-5 text-lg font-bold">
                        No Posts Yet
                    </h3>

                    <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-gray-500">
                        When you share posts, they'll appear here on your profile.
                    </p>

                    <Link
                        href="/home"
                        className="mt-5 inline-block rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                    >
                        Go to Home
                    </Link>
                </div>
            )}
        </section>
    );
}
