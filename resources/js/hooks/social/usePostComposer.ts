import { useEffect, useRef, useState } from 'react';
import type { ChangeEvent } from 'react';
import { router } from '@inertiajs/react';

const MAX_PHOTOS = 10;
const MAX_FILE_SIZE = 10 * 1024 * 1024;

const ALLOWED_FILE_TYPES = [
    'image/jpeg',
    'image/png',
    'image/webp',
];

export default function usePostComposer() {
    const [newPost, setNewPost] = useState('');
    const [postError, setPostError] = useState('');
    const [isPublishing, setIsPublishing] = useState(false);

    const [selectedPhotos, setSelectedPhotos] = useState<File[]>([]);
    const [photoPreviews, setPhotoPreviews] = useState<string[]>([]);

    const fileInputRef = useRef<HTMLInputElement>(null);
    const previewUrlsRef = useRef<string[]>([]);

    // Clean up any remaining preview URLs when the component unmounts.
    useEffect(() => {
        return () => {
            previewUrlsRef.current.forEach((url) => {
                URL.revokeObjectURL(url);
            });

            previewUrlsRef.current = [];
        };
    }, []);

    // Select and validate photos.
    const handlePhotoChange = (
        event: ChangeEvent<HTMLInputElement>,
    ) => {
        const files = Array.from(event.target.files ?? []);

        // Allow selecting the same file again later.
        event.target.value = '';

        if (files.length === 0) {
            return;
        }

        setPostError('');

        const remainingSlots = MAX_PHOTOS - selectedPhotos.length;

        if (remainingSlots <= 0) {
            setPostError('You can only upload a maximum of 10 photos.');
            return;
        }

        if (files.length > remainingSlots) {
            setPostError(
                `You can only select ${remainingSlots} more photo(s).`,
            );
            return;
        }

        const invalidType = files.find(
            (file) => !ALLOWED_FILE_TYPES.includes(file.type),
        );

        if (invalidType) {
            setPostError(
                'Only JPEG, PNG, and WEBP images are allowed.',
            );
            return;
        }

        const oversizedFile = files.find(
            (file) => file.size > MAX_FILE_SIZE,
        );

        if (oversizedFile) {
            setPostError(
                'Each photo must be 10 MB or smaller.',
            );
            return;
        }

        const newPreviews = files.map((file) => {
            const previewUrl = URL.createObjectURL(file);

            previewUrlsRef.current.push(previewUrl);

            return previewUrl;
        });

        setSelectedPhotos((previous) => [
            ...previous,
            ...files,
        ]);

        setPhotoPreviews((previous) => [
            ...previous,
            ...newPreviews,
        ]);
    };

    // Remove a selected photo.
    const removeSelectedPhoto = (index: number) => {
        const previewUrl = photoPreviews[index];

        if (previewUrl) {
            URL.revokeObjectURL(previewUrl);

            previewUrlsRef.current =
                previewUrlsRef.current.filter(
                    (url) => url !== previewUrl,
                );
        }

        setSelectedPhotos((previous) =>
            previous.filter((_, photoIndex) => photoIndex !== index),
        );

        setPhotoPreviews((previous) =>
            previous.filter((_, photoIndex) => photoIndex !== index),
        );

        setPostError('');
    };

    // Publish the post.
    const publishPost = () => {
        if (isPublishing) {
            return;
        }

        if (!newPost.trim() && selectedPhotos.length === 0) {
            setPostError('Please write something or select a photo.');
            return;
        }

        setPostError('');
        setIsPublishing(true);

        router.post(
            '/posts',
            {
                content: newPost,
                photos: selectedPhotos,
            },
            {
                forceFormData: true,
                preserveScroll: true,

                onSuccess: () => {
                    setNewPost('');
                    setSelectedPhotos([]);
                    setPhotoPreviews([]);

                    previewUrlsRef.current.forEach((url) => {
                        URL.revokeObjectURL(url);
                    });

                    previewUrlsRef.current = [];

                    if (fileInputRef.current) {
                        fileInputRef.current.value = '';
                    }
                },

                onError: (errors) => {
                    const message =
                        errors.content ||
                        errors.photos ||
                        Object.values(errors)[0];

                    setPostError(
                        Array.isArray(message)
                            ? message[0]
                            : message || 'Unable to publish your post.',
                    );
                },

                onFinish: () => {
                    setIsPublishing(false);
                },
            },
        );
    };

    return {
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
    };
}