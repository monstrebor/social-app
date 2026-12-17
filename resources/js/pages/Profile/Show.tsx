
import { Head } from '@inertiajs/react';

import ProfileNavbar from '@/components/profile/ProfileNavbar';
import ProfileHeader from '@/components/profile/ProfileHeader';
import ProfileIntroCard from '@/components/profile/ProfileIntroCard';
import ProfilePhotosCard from '@/components/profile/ProfilePhotosCard';
import ProfilePostsSection from '@/components/profile/ProfilePostsSection';
import ProfilePhotoModal from '@/components/profile/ProfilePhotoModal';
import EditBioModal from '@/components/profile/EditBioModal';

import useProfile from '@/hooks/profile/useProfile';

import type { ProfileProps } from '@/types/profile/types';
import { getProfileInitial } from '@/utils/profile/utils';

export default function Show({ user, posts = [] }: ProfileProps) {
    const {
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
    } = useProfile(user);

    const initial = getProfileInitial(user.name);

    return (
        <>
            <Head title={`${user.name} | Profile`} />

            <main className="min-h-screen overflow-x-hidden bg-[#f0f2f5] text-gray-900">

                {/* TOP NAVIGATION */}
                <ProfileNavbar />

                {/* PROFILE HEADER */}
                <ProfileHeader
                    user={user}
                    profilePhotoUrl={profilePhotoUrl}
                    coverPhotoUrl={coverPhotoUrl}
                    openPhotoModal={openPhotoModal}
                    shareProfile={shareProfile}
                    openBioModal={openBioModal}
                />

                {/* PROFILE CONTENT */}
                <div className="mx-auto grid max-w-6xl grid-cols-1 gap-5 px-4 py-5 sm:py-6 lg:grid-cols-5">

                    {/* LEFT COLUMN */}
                    <aside className="min-w-0 space-y-5">
                        <ProfileIntroCard
                            user={user}
                            openBioModal={openBioModal}
                        />

                        <ProfilePhotosCard
                            profilePhotoUrl={profilePhotoUrl}
                            coverPhotoUrl={coverPhotoUrl}
                        />
                    </aside>

                    {/* RIGHT COLUMN: POSTS WITH SHARED COMMENTS */}
                    <ProfilePostsSection
                        user={user}
                        posts={posts}
                        profilePhotoUrl={profilePhotoUrl}
                        openPhotoModal={openPhotoModal}
                    />
                </div>

                {/* FOOTER */}
                <footer className="px-4 py-8 text-center text-xs text-gray-400">
                    © {new Date().getFullYear()} Social-App. All rights reserved.
                </footer>
            </main>

            {/* PROFILE PHOTO MODAL */}
            <ProfilePhotoModal
                isOpen={isPhotoModalOpen}
                processing={processing}
                photoPreview={photoPreview}
                initial={initial}
                userName={user.name}
                selectedPhoto={data.profile_photo}
                error={errors.profile_photo}
                onClose={closePhotoModal}
                onSelectPhoto={selectProfilePhoto}
                onUpload={uploadProfilePhoto}
            />

            {/* EDIT BIO MODAL */}
            <EditBioModal
                isOpen={isBioModalOpen}
                bio={data.bio}
                error={errors.bio}
                processing={processing}
                onBioChange={(value) => setData('bio', value)}
                onClose={closeBioModal}
                onSave={saveBio}
            />
        </>
    );
}
