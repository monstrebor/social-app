import type { ChangeEvent } from 'react';

interface ProfilePhotoModalProps {
    isOpen: boolean;
    processing: boolean;
    photoPreview: string | null;
    initial: string;
    userName: string;
    selectedPhoto: File | null;
    error: string | undefined;
    onClose: () => void;
    onSelectPhoto: (file: File | null) => void;
    onUpload: () => void;
}

export default function ProfilePhotoModal({
    isOpen,
    processing,
    photoPreview,
    initial,
    userName,
    selectedPhoto,
    error,
    onClose,
    onSelectPhoto,
    onUpload,
}: ProfilePhotoModalProps) {
    if (!isOpen) return null;

    const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0] ?? null;

        onSelectPhoto(file);

        // Allow selecting the same file again.
        event.target.value = '';
    };

    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
            onClick={onClose}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="photo-modal-title"
                className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl"
                onClick={(event) => event.stopPropagation()}
            >
                {/* HEADER */}
                <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
                    <h2
                        id="photo-modal-title"
                        className="text-lg font-bold text-gray-900"
                    >
                        Profile Picture
                    </h2>

                    <button
                        type="button"
                        onClick={onClose}
                        disabled={processing}
                        aria-label="Close modal"
                        className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-2xl text-gray-600 transition hover:bg-gray-200 disabled:opacity-50"
                    >
                        &times;
                    </button>
                </div>

                {/* BODY */}
                <div className="flex flex-col items-center px-6 py-7">
                    <div className="h-56 w-56 overflow-hidden rounded-full border border-gray-200 bg-gray-100 shadow-sm sm:h-64 sm:w-64">
                        {photoPreview ? (
                            <img
                                src={photoPreview}
                                alt="Profile photo preview"
                                className="h-full w-full object-cover"
                            />
                        ) : (
                            <div className="flex h-full w-full items-center justify-center text-7xl font-bold text-gray-400">
                                {initial}
                            </div>
                        )}
                    </div>

                    <h3 className="mt-5 text-lg font-bold text-gray-900">
                        {userName}
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                        Your profile picture
                    </p>

                    {/* UPLOAD BUTTON */}
                    <label
                        htmlFor="modal_profile_photo"
                        className={`mt-6 w-full rounded-xl bg-blue-600 px-5 py-3 text-center text-sm font-bold text-white transition hover:bg-blue-700 ${
                            processing
                                ? 'cursor-not-allowed opacity-50'
                                : 'cursor-pointer'
                        }`}
                    >
                        📷 Upload New Profile Photo
                    </label>

                    <input
                        id="modal_profile_photo"
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        className="hidden"
                        disabled={processing}
                        onChange={handleFileChange}
                    />

                    {error && (
                        <p className="mt-3 w-full text-center text-sm text-red-500">
                            {error}
                        </p>
                    )}

                    {/* SAVE BUTTON */}
                    {selectedPhoto && (
                        <button
                            type="button"
                            onClick={onUpload}
                            disabled={processing}
                            className="mt-3 w-full rounded-xl bg-green-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {processing
                                ? 'Uploading Photo...'
                                : 'Save New Profile Photo'}
                        </button>
                    )}

                    {/* CANCEL */}
                    <button
                        type="button"
                        onClick={onClose}
                        disabled={processing}
                        className="mt-3 w-full rounded-xl bg-gray-100 px-5 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-200 disabled:opacity-50"
                    >
                        Cancel
                    </button>
                </div>
            </div>
        </div>
    );
}
