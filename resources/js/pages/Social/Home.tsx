
import { Head } from '@inertiajs/react';

import FlashNotification from '@/components/FlashNotification';

// Navigation components
import TopNavbar from '@/components/social/navigation/TopNavbar';
import MobileSearch from '@/components/social/navigation/MobileSearch';
import MobileNavigation from '@/components/social/navigation/MobileNavigation';
import LeftSidebar from '@/components/social/navigation/LeftSidebar';

// Feed components
import WelcomeBanner from '@/components/social/feed/WelcomeBanner';
import CreatePostForm from '@/components/social/feed/CreatePostForm';
import FeedFilter from '@/components/social/feed/FeedFilter';
import PostFeed from '@/components/social/feed/PostFeed';

// Sidebar components
import RightSidebar from '@/components/social/sidebar/RightSidebar';

// Custom hooks
import useHomeData from '@/hooks/social/useHomeData';
import usePostComposer from '@/hooks/social/usePostComposer';
import usePostActions from '@/hooks/social/usePostActions';

// Types
import type { HomeProps } from '@/types/social/types';

export default function Home({ user, posts: initialPosts }: HomeProps) {
    // Feed data and state
    const { posts, setPosts } = useHomeData(initialPosts);

    // Post creation and image upload
    const {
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
    } = usePostComposer();

    // Post interactions
    const { toggleLike } = usePostActions(setPosts);

    return (
        <>
            <Head title="Home" />

            <FlashNotification />

            <div className="min-h-screen overflow-x-hidden bg-gray-50 text-gray-900">

                {/* Top navigation */}
                <TopNavbar user={user} />

                {/* Mobile search */}
                <MobileSearch />

                {/* Mobile navigation */}
                <MobileNavigation />

                {/* Main page layout */}
                <div className="mx-auto grid max-w-[1500px] grid-cols-1 gap-5 px-3 py-5 sm:px-6 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-6 xl:grid-cols-[240px_minmax(0,1fr)_300px]">

                    {/* Left sidebar */}
                    <LeftSidebar user={user} />

                    {/* Main feed */}
                    <main className="min-w-0 space-y-5">

                        <WelcomeBanner userName={user.name} />

                        <CreatePostForm
                            user={user}
                            newPost={newPost}
                            setNewPost={setNewPost}
                            postError={postError}
                            isPublishing={isPublishing}
                            selectedPhotos={selectedPhotos}
                            photoPreviews={photoPreviews}
                            fileInputRef={fileInputRef}
                            handlePhotoChange={handlePhotoChange}
                            removeSelectedPhoto={removeSelectedPhoto}
                            publishPost={publishPost}
                        />

                        <FeedFilter />

                        {/* Posts with shared comment functionality */}
                        <PostFeed
                            posts={posts}
                            onToggleLike={toggleLike}
                        />

                    </main>

                    {/* Right sidebar */}
                    <RightSidebar />

                </div>
            </div>
        </>
    );
}
