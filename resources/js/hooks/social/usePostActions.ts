import type {
    Dispatch,
    SetStateAction,
} from 'react';

import type { Post } from '@/types/social/types';

export default function usePostActions(
    setPosts: Dispatch<SetStateAction<Post[]>>,
) {
    const toggleLike = (postId: number) => {
        setPosts((previousPosts) =>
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
            }),
        );
    };

    return {
        toggleLike,
    };
}