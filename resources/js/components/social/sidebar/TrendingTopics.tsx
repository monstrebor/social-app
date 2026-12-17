const trendingTopics = [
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

export default function TrendingTopics() {
    return (
        <section className="rounded-2xl border border-gray-200 bg-white p-4">
            <div className="mb-4 flex items-center justify-between">
                <h2 className="font-bold text-gray-900">
                    Trending Topics
                </h2>

                <span className="text-lg">🔥</span>
            </div>

            <div className="space-y-4">
                {trendingTopics.map((topic, index) => (
                    <div
                        key={topic.id}
                        className="flex items-start gap-3"
                    >
                        <span className="text-sm font-bold text-gray-400">
                            {index + 1}
                        </span>

                        <div className="min-w-0">
                            <p className="text-sm font-semibold text-indigo-600">
                                {topic.hashtag}
                            </p>

                            <p className="mt-0.5 text-xs text-gray-500">
                                {topic.posts}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}