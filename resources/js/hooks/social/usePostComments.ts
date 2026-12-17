
import { useState } from 'react';
import { router } from '@inertiajs/react';

export interface PostComment {
    id: number;
    postId: number;
    userId: number;
    name: string;
    avatar: string;
    avatarPhoto: string | null;
    content: string;
    time: string;
}

interface UsePostCommentsReturn {
    comments: PostComment[];
    newComment: string;
    setNewComment: (value: string) => void;
    isLoading: boolean;
    isSubmitting: boolean;
    showComments: boolean;
    toggleComments: () => void;
    loadComments: () => Promise<void>;
    submitComment: () => void;
}

export default function usePostComments(
    postId: number,
): UsePostCommentsReturn {
    const [comments, setComments] = useState<PostComment[]>([]);
    const [newComment, setNewComment] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showComments, setShowComments] = useState(false);
    const [hasLoadedComments, setHasLoadedComments] = useState(false);

    const loadComments = async () => {
        if (hasLoadedComments || isLoading) return;

        setIsLoading(true);

        try {
            const response = await fetch(`/posts/${postId}/comments`, {
                method: 'GET',
                headers: {
                    Accept: 'application/json',
                    'X-Requested-With': 'XMLHttpRequest',
                },
            });

            if (!response.ok) {
                throw new Error('Failed to load comments.');
            }

            const data = await response.json();

            setComments(data.comments ?? []);
            setHasLoadedComments(true);
        } catch (error) {
            console.error('Error loading comments:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const toggleComments = () => {
        const nextState = !showComments;

        setShowComments(nextState);

        if (nextState) {
            void loadComments();
        }
    };

    const submitComment = () => {
        const content = newComment.trim();

        if (!content || isSubmitting) return;

        setIsSubmitting(true);

        router.post(
            `/posts/${postId}/comments`,
            { content },
            {
                preserveScroll: true,
                onSuccess: () => {
                    setNewComment('');
                    setHasLoadedComments(false);
                    void loadComments();
                },
                onFinish: () => {
                    setIsSubmitting(false);
                },
            },
        );
    };

    return {
        comments,
        newComment,
        setNewComment,
        isLoading,
        isSubmitting,
        showComments,
        toggleComments,
        loadComments,
        submitComment,
    };
}
