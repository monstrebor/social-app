export interface SuggestedPerson {
    id: number;
    name: string;
    username: string;
    initials: string;
}

export interface TrendingTopic {
    id: number;
    hashtag: string;
    posts: string;
}

// Suggested people
export const suggestions: SuggestedPerson[] = [
    {
        id: 1,
        name: 'Emily Johnson',
        username: '@emilyj',
        initials: 'EJ',
    },
    {
        id: 2,
        name: 'Michael Brown',
        username: '@michaelb',
        initials: 'MB',
    },
    {
        id: 3,
        name: 'Olivia Davis',
        username: '@oliviad',
        initials: 'OD',
    },
];

// Trending topics
export const trendingTopics: TrendingTopic[] = [
    {
        id: 1,
        hashtag: '#WebDevelopment',
        posts: '12.5K posts',
    },
    {
        id: 2,
        hashtag: '#Technology',
        posts: '8.2K posts',
    },
    {
        id: 3,
        hashtag: '#Programming',
        posts: '6.7K posts',
    },
    {
        id: 4,
        hashtag: '#Community',
        posts: '4.3K posts',
    },
];