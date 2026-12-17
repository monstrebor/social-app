export interface User {
    id: number;
    name: string;
    email: string;
    profile_photo: string | null;
    cover_photo: string | null;
    bio: string | null;
}

export interface Post {
    id: number;
    name: string;
    username: string;
    avatar: string;

    avatarPhoto?: string | null;

    imageUrl: string | null;
    imageUrls?: string[] | null;

    time: string;
    content: string;
    likes: number;
    comments: number;
    liked: boolean;
}

export interface HomeProps {
    user: User;
    posts: Post[];
}