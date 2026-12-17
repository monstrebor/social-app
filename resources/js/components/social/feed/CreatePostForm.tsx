import type { ChangeEvent, RefObject } from 'react';

import Avatar from '@/components/social/Avatar';
import { getInitials } from '@/utils/social/utils';
import type { User } from '@/types/social/types';

interface CreatePostFormProps {
    user: User;

    newPost: string;
    setNewPost: (value: string) => void;

    postError: string;
    isPublishing: boolean;

    selectedPhotos: File[];
    photoPreviews: string[];

    fileInputRef: RefObject<HTMLInputElement | null>;

    handlePhotoChange: (event: ChangeEvent<HTMLInputElement>) => void;
    removeSelectedPhoto: (index: number) => void;
    publishPost: () => void;
}

export default function CreatePostForm({
    user,
    newPost,
    setNewPost,
    postError,
    isPublishing,
    selectedPhotos,
    photoPreviews,
    fileInputRef,
    handlePhotoChange,
    removeSelectedPhoto,
    publishPost,
}: CreatePostFormProps) {
    const initials = getInitials(user.name);

    return (
        <section className="rounded-2xl border border-gray-200 bg-white p-3 shadow-sm sm:p-5">
            <div className="flex min-w-0 gap-2 sm:gap-3">
                <Avatar
                    initials={initials}
                    size="large"
                    src={user.profile_photo}
                />

                <div className="min-w-0 flex-1">
                    {/* POST TEXT */}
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

                    {/* ERROR MESSAGE */}
                    {postError && (
                        <p className="mt-2 text-sm text-red-500">
                            {postError}
                        </p>
                    )}

                    {/* FORM ACTIONS */}
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap gap-1 sm:gap-2">
                            <input
                                ref={fileInputRef}
                                type="file"
                                name="photos"
                                accept="image/jpeg,image/png,image/webp"
                                multiple
                                className="hidden"
                                onChange={handlePhotoChange}
                            />

                            <button
                                type="button"
                                onClick={() => fileInputRef.current?.click()}
                                disabled={selectedPhotos.length >= 10}
                                className="rounded-lg px-2 py-2 text-xs text-gray-500 hover:bg-gray-100 disabled:opacity-40 sm:px-3 sm:text-sm"
                            >
                                ▧ Photo{' '}
                                {selectedPhotos.length > 0 &&
                                    `(${selectedPhotos.length})`}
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
    );
}
