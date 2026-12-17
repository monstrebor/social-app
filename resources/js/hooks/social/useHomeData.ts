import { useEffect, useState } from 'react';

import type { Post } from '@/types/social/types';

export default function useHomeData(initialPosts: Post[]) {
    const [posts, setPosts] = useState<Post[]>(initialPosts ?? []);

    useEffect(() => {
        setPosts(initialPosts ?? []);
    }, [initialPosts]);

    return {
        posts,
        setPosts,
    };
}