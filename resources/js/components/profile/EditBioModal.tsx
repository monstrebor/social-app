interface EditBioModalProps {
    isOpen: boolean;
    bio: string;
    error: string | undefined;
    processing: boolean;
    onBioChange: (value: string) => void;
    onClose: () => void;
    onSave: () => void;
}

export default function EditBioModal({
    isOpen,
    bio,
    error,
    processing,
    onBioChange,
    onClose,
    onSave,
}: EditBioModalProps) {
    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
            onClick={onClose}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="bio-modal-title"
                className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl"
                onClick={(event) => event.stopPropagation()}
            >
                {/* HEADER */}
                <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
                    <h2
                        id="bio-modal-title"
                        className="text-lg font-bold text-gray-900"
                    >
                        Edit Bio
                    </h2>

                    <button
                        type="button"
                        onClick={onClose}
                        disabled={processing}
                        aria-label="Close bio editor"
                        className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-2xl text-gray-600 transition hover:bg-gray-200 disabled:opacity-50"
                    >
                        &times;
                    </button>
                </div>

                {/* BODY */}
                <div className="p-6">
                    <label
                        htmlFor="profile_bio"
                        className="mb-2 block text-sm font-semibold text-gray-700"
                    >
                        About Yourself
                    </label>

                    <textarea
                        id="profile_bio"
                        value={bio}
                        onChange={(event) => onBioChange(event.target.value)}
                        rows={6}
                        maxLength={5000}
                        placeholder="Write something about yourself..."
                        disabled={processing}
                        className="w-full resize-y rounded-xl border border-gray-300 px-4 py-3 text-sm leading-6 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-gray-100"
                    />

                    <div className="mt-2 flex items-start justify-between gap-3">
                        {error ? (
                            <p className="text-sm text-red-500">
                                {error}
                            </p>
                        ) : (
                            <p className="text-xs text-gray-400">
                                Share something about yourself.
                            </p>
                        )}

                        <span className="shrink-0 text-xs text-gray-400">
                            {bio.length}/5000
                        </span>
                    </div>

                    {/* ACTION BUTTONS */}
                    <div className="mt-6 flex justify-end gap-3">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={processing}
                            className="rounded-lg bg-gray-100 px-5 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-200 disabled:opacity-50"
                        >
                            Cancel
                        </button>

                        <button
                            type="button"
                            onClick={onSave}
                            disabled={processing}
                            className="rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-bold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {processing ? 'Saving...' : 'Save Bio'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
