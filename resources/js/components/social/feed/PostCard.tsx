
import Avatar from '@/components/social/Avatar';
import usePostComments from '@/hooks/social/usePostComments';

import { getPostImageUrl } from '@/utils/social/utils';
import type { Post } from '@/types/social/types';

interface PostCardProps {
    post: Post;
    onToggleLike: (postId: number) => void;
}

export default function PostCard({
    post,
    onToggleLike,
}: PostCardProps) {
    const {
        comments,
        newComment,
        setNewComment,
        isLoading,
        isSubmitting,
        showComments,
        toggleComments,
        submitComment,
    } = usePostComments(post.id);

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
        <article className="min-w-0 rounded-2xl border border-gray-200 bg-white p-3 shadow-sm sm:p-5">

            {/* POST HEADER */}
            <div className="flex min-w-0 items-start justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                    <Avatar
                        initials={post.avatar}
                        src={post.avatarPhoto}
                    />

                    <div className="min-w-0">
                        <h3 className="truncate text-sm font-bold">
                            {post.name}
                        </h3>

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
                                    console.error(
                                        'Post image failed:',
                                        imageUrl,
                                    );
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

            {/* POST COUNTS */}
            <div className="mt-5 flex items-center justify-between gap-2 border-b border-gray-100 pb-3 text-xs text-gray-500">
                <span>♡ {post.likes} likes</span>
                <span>{comments.length || post.comments} comments</span>
            </div>

            {/* POST ACTIONS */}
            <div className="mt-2 flex items-center gap-1 sm:gap-2">
                <button
                    type="button"
                    onClick={() => onToggleLike(post.id)}
                    className={`flex min-w-0 flex-1 items-center justify-center gap-1 rounded-xl py-2.5 text-xs font-medium transition hover:bg-gray-50 sm:gap-2 sm:text-sm ${
                        post.liked ? 'text-red-500' : 'text-gray-500'
                    }`}
                >
                    {post.liked ? '♥' : '♡'} Like
                </button>

                <button
                    type="button"
                    onClick={toggleComments}
                    className={`flex min-w-0 flex-1 items-center justify-center gap-1 rounded-xl py-2.5 text-xs font-medium transition hover:bg-gray-50 sm:gap-2 sm:text-sm ${
                        showComments ? 'text-blue-600' : 'text-gray-500'
                    }`}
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

            {/* COMMENTS SECTION */}
            {showComments && (
                <div className="mt-4 border-t border-gray-100 pt-4">

                    {/* COMMENT INPUT */}
                    <form
                        onSubmit={(event) => {
                            event.preventDefault();
                            submitComment();
                        }}
                        className="flex items-center gap-2"
                    >
                        <input
                            type="text"
                            value={newComment}
                            onChange={(event) =>
                                setNewComment(event.target.value)
                            }
                            placeholder="Write a comment..."
                            maxLength={2000}
                            className="min-w-0 flex-1 rounded-full border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm outline-none transition focus:border-blue-400 focus:bg-white"
                        />

                        <button
                            type="submit"
                            disabled={!newComment.trim() || isSubmitting}
                            className="rounded-full bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {isSubmitting ? 'Posting...' : 'Post'}
                        </button>
                    </form>

                    {/* COMMENT LIST */}
                    <div className="mt-4 space-y-4">
                        {isLoading ? (
                            <p className="py-3 text-center text-sm text-gray-400">
                                Loading comments...
                            </p>
                        ) : comments.length > 0 ? (
                            comments.map((comment) => (
                                <div
                                    key={comment.id}
                                    className="flex items-start gap-2"
                                >
                                    <Avatar
                                        initials={comment.avatar}
                                        src={comment.avatarPhoto}
                                    />

                                    <div className="min-w-0 flex-1 rounded-2xl bg-gray-50 px-4 py-3">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <span className="text-sm font-semibold text-gray-900">
                                                {comment.name}
                                            </span>

                                            <span className="text-xs text-gray-400">
                                                {comment.time}
                                            </span>
                                        </div>

                                        <p className="mt-1 whitespace-pre-wrap break-words text-sm text-gray-700">
                                            {comment.content}
                                        </p>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p className="py-3 text-center text-sm text-gray-400">
                                No comments yet. Be the first to comment!
                            </p>
                        )}
                    </div>
                </div>
            )}
        </article>
    );
}
