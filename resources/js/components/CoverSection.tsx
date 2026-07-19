

import { Camera, Pencil } from 'lucide-react';

interface User {
    id: number;
    name: string;
    avatar?: string | null;
}

interface CoverSectionProps {
    user: User;
    cover?: string | null;
    bio?: string | null;
    postsCount?: number;
    friendsCount?: number;

    onEditProfile?: () => void;
    onEditCover?: () => void;
    onEditAvatar?: () => void;
}

export default function CoverSection({
    user,
    cover,
    bio,
    postsCount = 0,
    friendsCount = 0,
    onEditProfile,
    onEditCover,
    onEditAvatar,
}: CoverSectionProps) {
    return (
        <div className="overflow-hidden rounded-2xl bg-white shadow">

            {/* Cover */}
            <div className="relative h-52 bg-gray-200 md:h-80">

                {cover ? (
                    <img
                        src={`/storage/${cover}`}
                        alt="Cover"
                        className="h-full w-full object-cover"
                    />
                ) : (
                    <div className="flex h-full items-center justify-center bg-gradient-to-r from-blue-500 via-sky-500 to-indigo-500">
                        <span className="text-lg font-semibold text-white">
                            Add Cover Photo
                        </span>
                    </div>
                )}

                <button
                    onClick={onEditCover}
                    className="absolute right-5 bottom-5 flex items-center gap-2 rounded-lg bg-white px-4 py-2 font-medium shadow transition hover:bg-gray-100"
                >
                    <Camera size={18} />
                    Edit cover photo
                </button>
            </div>

            {/* Profile */}
            <div className="relative px-8 pb-6">

                <div className="-mt-20 flex flex-col items-center gap-5 md:flex-row md:items-end">

                    {/* Avatar */}
                    <div className="relative">

                        <img
                            src={
                                user.avatar
                                    ? `/storage/${user.avatar}`
                                    : `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&size=200`
                            }
                            alt={user.name}
                            className="h-40 w-40 rounded-full border-4 border-white object-cover shadow-lg"
                        />

                        <button
                            onClick={onEditAvatar}
                            className="absolute right-2 bottom-2 rounded-full bg-gray-200 p-2 shadow transition hover:bg-gray-300"
                        >
                            <Camera size={18} />
                        </button>
                    </div>

                    {/* User */}
                    <div className="flex-1 text-center md:text-left">

                        <h1 className="text-4xl font-bold text-gray-900">
                            {user.name}
                        </h1>

                        <p className="mt-1 text-gray-500">
                            @{user.name.toLowerCase().replace(/\s+/g, '')}
                        </p>

                        {bio && (
                            <p className="mt-3 max-w-xl text-gray-700">
                                {bio}
                            </p>
                        )}

                        <div className="mt-4 flex flex-wrap items-center justify-center gap-6 text-gray-600 md:justify-start">

                            <span>
                                <strong className="text-gray-900">
                                    {postsCount}
                                </strong>{' '}
                                Posts
                            </span>

                            <span>
                                <strong className="text-gray-900">
                                    {friendsCount}
                                </strong>{' '}
                                Friends
                            </span>
                        </div>
                    </div>

                    {/* Button */}
                    <div className="mt-4 md:mt-0">

                        <button
                            onClick={onEditProfile}
                            className="flex items-center gap-2 rounded-lg bg-[#1877F2] px-5 py-3 font-semibold text-white transition hover:bg-[#166FE5]"
                        >
                            <Pencil size={18} />
                            Edit Profile
                        </button>

                    </div>
                </div>
            </div>
        </div>
    );
}