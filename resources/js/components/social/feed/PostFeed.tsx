import PostCard from './PostCard';

import type { Post } from '@/types/social/types';

interface PostFeedProps {
    posts: Post[];
    onToggleLike: (postId: number) => void;
}

export default function PostFeed({
    posts,
    onToggleLike,
}: PostFeedProps) {
    if (posts.length === 0) {
        return (
            <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center">
                <div className="text-4xl">📝</div>

                <h3 className="mt-3 font-bold text-gray-900">
                    No posts yet
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                    Be the first to share something with your community.
                </p>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            {posts.map((post) => (
                <PostCard
                    key={post.id}
                    post={post}
                    onToggleLike={onToggleLike}
                />
            ))}
        </div>
    );
}
