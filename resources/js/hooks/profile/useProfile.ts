import { useEffect, useState } from 'react';
import { useForm } from '@inertiajs/react';

import type {
    ProfileFormData,
    ProfileUser,
} from '@/types/profile/types';

import { getStorageUrl } from '@/utils/profile/utils';

export default function useProfile(user: ProfileUser) {
    // Modal states
    const [isPhotoModalOpen, setIsPhotoModalOpen] = useState(false);
    const [isBioModalOpen, setIsBioModalOpen] = useState(false);

    // Profile update form
    const {
        data,
        setData,
        put,
        processing,
        errors,
        reset,
    } = useForm<ProfileFormData>({
        name: user.name,
        bio: user.bio ?? '',
        profile_photo: null,
        cover_photo: null,
    });

    // Profile photo preview
    const [photoPreview, setPhotoPreview] = useState<string | null>(
        getStorageUrl(user.profile_photo),
    );

    useEffect(() => {
        if (!data.profile_photo) {
            setPhotoPreview(getStorageUrl(user.profile_photo));
            return;
        }

        const objectUrl = URL.createObjectURL(data.profile_photo);

        setPhotoPreview(objectUrl);

        return () => {
            URL.revokeObjectURL(objectUrl);
        };
    }, [data.profile_photo, user.profile_photo]);

    // Stored image URLs
    const profilePhotoUrl = getStorageUrl(user.profile_photo);
    const coverPhotoUrl = getStorageUrl(user.cover_photo);

    // ==========================================
    // PROFILE PHOTO MODAL
    // ==========================================

    const openPhotoModal = () => {
        setData('profile_photo', null);
        setIsPhotoModalOpen(true);
    };

    const closePhotoModal = () => {
        if (processing) return;

        setIsPhotoModalOpen(false);
        reset('profile_photo');
    };

    const selectProfilePhoto = (file: File | null) => {
        setData('profile_photo', file);
    };

    const uploadProfilePhoto = () => {
        if (!data.profile_photo || processing) return;

        put('/profile', {
            forceFormData: true,

            onSuccess: () => {
                setIsPhotoModalOpen(false);
                reset('profile_photo');
            },

            onError: (validationErrors) => {
                console.error(
                    'Profile photo upload failed:',
                    validationErrors,
                );
            },
        });
    };

    // ==========================================
    // BIO MODAL
    // ==========================================

    const openBioModal = () => {
        setData('bio', user.bio ?? '');
        setIsBioModalOpen(true);
    };

    const closeBioModal = () => {
        if (processing) return;

        setIsBioModalOpen(false);
        setData('bio', user.bio ?? '');
    };

    const saveBio = () => {
        if (processing) return;

        put('/profile', {
            forceFormData: true,

            onSuccess: () => {
                setIsBioModalOpen(false);
            },

            onError: (validationErrors) => {
                console.error('Bio update failed:', validationErrors);
            },
        });
    };

    // ==========================================
    // SHARE PROFILE
    // ==========================================

    const shareProfile = async () => {
        try {
            await navigator.clipboard.writeText(window.location.href);
            alert('Profile link copied!');
        } catch {
            alert('Unable to copy profile link.');
        }
    };

    return {
        data,
        setData,
        processing,
        errors,

        photoPreview,
        profilePhotoUrl,
        coverPhotoUrl,

        isPhotoModalOpen,
        isBioModalOpen,

        openPhotoModal,
        closePhotoModal,
        selectProfilePhoto,
        uploadProfilePhoto,

        openBioModal,
        closeBioModal,
        saveBio,

        shareProfile,
    };
}
