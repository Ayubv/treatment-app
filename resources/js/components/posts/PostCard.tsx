import { ThumbsUp, MessageSquare, Share2 } from 'lucide-react';
import { timeAgo } from '@/lib/utils/timeAgo';
//import type { FeedItem } from '@/types';
import MediaGrid from './MediaGrid';

// Keep your interfaces here
interface User {
    id: number;
    name: string;
    avatar?: string | null;
}

export interface Media {
    id: number;
    type: 'image' | 'video';
    file: string;
}

export interface Post {
    id: number;
    content: string | null;
    created_at: string;
    user: User;
    media: Media[];
    likes_count: number;
    comments_count: number;
    shares_count: number;
    is_liked: boolean;
}

interface Props {
    item: any;
    post: any;
    isShared?: boolean;

    onLike: (id: number, isShared: boolean) => void;

    onComment: (id: number, isShared: boolean) => void;

    onShare: (id: number, isShared: boolean) => void;
}

export default function PostCard({
    item,
    post,
    isShared = false,
    onLike,
    onComment,
    onShare,
}: Props) {
    const user = post?.user;

    return (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            {/* Header */}
            <div className="flex items-center gap-3 p-4">
                <div className="rounded-full bg-gradient-to-br from-blue-600 via-sky-500 to-cyan-400 p-[2px] shadow-lg">
                    <img
                        src={
                            user?.avatar
                                ? `/storage/${post.user.avatar}`
                                : `https://ui-avatars.com/api/?name=${encodeURIComponent(
                                      user?.name,
                                  )}&background=2563eb&color=ffffff&size=300`
                        }
                        alt={user?.name}
                        className="h-11 w-11 rounded-full border-2 border-white object-cover"
                    />
                </div>
                <div>
                    <h3 className="font-semibold">{user?.name}</h3>
                    <p className="text-xs text-slate-500">
                        {timeAgo(post.created_at)}
                    </p>
                </div>
            </div>

            {/* Content */}
            {post.content && (
                <div className="px-4 pb-4 whitespace-pre-line">
                    {post.content}
                </div>
            )}

            {/* Media */}
            {post.media?.length > 0 && <MediaGrid media={post.media} />}

            {/* Counts */}
            <div className="flex items-center justify-between px-4 py-2 text-sm text-slate-500">
                <div className="flex items-center gap-2">
                    {post.likes_count > 0 && (
                        <>
                            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#0866FF]">
                                <ThumbsUp
                                    className="h-3.5 w-3.5 fill-white text-white"
                                    strokeWidth={2}
                                />
                            </span>

                            <span>{post.likes_count}</span>
                        </>
                    )}
                </div>
                <div className="flex gap-4">
                    <button
                        onClick={() => onComment?.(post.id, false)}
                        className="hover:underline"
                    >
                        {post.comments_count} Comments
                    </button>
                    <button
                        onClick={() => onShare?.(post.id, false)}
                        className="hover:underline"
                    >
                        {post.shares_count} Shares
                    </button>
                </div>
            </div>

            <div className="mx-4 border-b" />

            {/* Actions */}
            <div className="grid grid-cols-3">
                <button
                    onClick={() =>
                        onLike(isShared ? item.data.id : post.id, isShared)
                    }
                    className={`flex items-center justify-center gap-2 py-3 transition hover:bg-slate-100 ${
                        post.is_liked
                            ? 'font-semibold text-[#0866FF]'
                            : 'text-slate-600'
                    }`}
                >
                    <ThumbsUp
                        className={`h-5 w-5 ${post.is_liked ? 'fill-[#0866FF]' : ''}`}
                    />
                    Like
                </button>
                <button
                    onClick={() =>
                        onComment(isShared ? item.data.id : post.id, isShared)
                    }
                    className="flex items-center justify-center gap-2 py-3 text-slate-600 transition hover:bg-slate-100"
                >
                    <MessageSquare className="h-5 w-5" />
                    Comment
                </button>
                <button
                    onClick={() =>
                        onShare?.(isShared ? item.data.id : post.id, isShared)
                    }
                    className="flex items-center justify-center gap-2 py-3 text-slate-600 transition hover:bg-slate-100"
                >
                    <Share2 className="h-5 w-5" />
                    Share
                </button>
            </div>
        </div>
    );
}
