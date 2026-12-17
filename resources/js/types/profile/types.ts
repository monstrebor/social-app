export interface ProfileUser {
    id: number;
    name: string;
    email: string;
    email_verified_at: string | null;
    profile_photo: string | null;
    cover_photo: string | null;
    bio: string | null;
}

export interface ProfilePost {
    id: number;
    name: string;
    username: string;
    avatar: string;
    avatarPhoto: string | null;
    imageUrls: string[];
    time: string;
    content: string;
    likes: number;
    comments: number;
    liked: boolean;
}

export interface ProfileProps {
    user: ProfileUser;
    posts: ProfilePost[];
}

export interface ProfileFormData {
    name: string;
    bio: string;
    profile_photo: File | null;
    cover_photo: File | null;
}