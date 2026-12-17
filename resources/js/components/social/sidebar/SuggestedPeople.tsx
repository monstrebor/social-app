const suggestions = [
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

export default function SuggestedPeople() {
    return (
        <section className="rounded-2xl border border-gray-200 bg-white p-4">
            <div className="mb-4 flex items-center justify-between">
                <h2 className="font-bold text-gray-900">
                    People you may know
                </h2>

                <button
                    type="button"
                    className="text-xs font-semibold text-indigo-600 hover:text-indigo-700"
                >
                    See all
                </button>
            </div>

            <div className="space-y-4">
                {suggestions.map((person) => (
                    <div
                        key={person.id}
                        className="flex items-center justify-between gap-2"
                    >
                        <div className="flex min-w-0 items-center gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700">
                                {person.initials}
                            </div>

                            <div className="min-w-0">
                                <p className="truncate text-sm font-semibold text-gray-800">
                                    {person.name}
                                </p>
                                <p className="truncate text-xs text-gray-500">
                                    {person.username}
                                </p>
                            </div>
                        </div>

                        <button
                            type="button"
                            className="shrink-0 rounded-lg bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-600 transition hover:bg-indigo-100"
                        >
                            Follow
                        </button>
                    </div>
                ))}
            </div>
        </section>
    );
}