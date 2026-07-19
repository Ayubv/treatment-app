import { Globe2 } from 'lucide-react';
import React from 'react';
import { timeAgo } from '@/lib/utils/timeAgo';

import type { FeedItem, User } from '@/types';

import PostCard from '../../components/posts/PostCard';
import PostComments from '../../components/posts/PostComments';

interface FeedCardProps {
    item: FeedItem;

    auth: {
        user: User;
    };

    commentOpen: number | null;

    commentText: Record<number, string>;

    setCommentText: React.Dispatch<
        React.SetStateAction<Record<number, string>>
    >;

     onCommentSubmit: (
        postId: number,
        isShared: boolean
    ) => Promise<void>;
    onShare: (postId: number) => void;

    onCommentLike?: (commentId: number) => void;
    onReplySubmit: (commentId: number, reply: string) => void;

    onLike: (id: number, isShared: boolean) => void;

    onComment: (id: number, isShared: boolean) => void;
}

export default function FeedCard({
    item,
    auth,
    commentOpen,
    commentText,
    setCommentText,
    onLike,
    onComment,
    onCommentSubmit,
    onShare,
    onReplySubmit, // ✅ add this
}: FeedCardProps) {
    const post = item.type === 'post' ? item.data : item.data.post;

    const isShared = item.type === 'share';

    console.log('Feed Item:', item);

    const displayPost = isShared
        ? {
              ...post,

              likes_count: item.data.likes_count,

              comments_count: item.data.comments_count,

              is_liked: item.data.is_liked,

              comments: item.data.comments ?? [],
          }
        : post;

    return (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            {/* Share Header */}
            {item.type === 'share' && (
                <div className="border-b border-slate-200 px-5 py-4">
                    <div className="flex items-start gap-3">
                        <div className="rounded-full bg-gradient-to-br from-emerald-500 via-green-500 to-lime-400 p-[3px] shadow-lg">
                            <img
                                src={
                                    item.data.user?.avatar
                                        ? `/storage/${item.data.user.avatar}`
                                        : `https://ui-avatars.com/api/?name=${encodeURIComponent(
                                              item.data.user?.name ?? 'User',
                                          )}&background=10b981&color=ffffff&size=300`
                                }
                                alt={item.data.user?.name}
                                className="h-12 w-12 rounded-full border-2 border-white object-cover"
                            />
                        </div>

                        <div className="flex-1">
                            {/* Name */}
                            <h3 className="cursor-pointer text-[16px] font-semibold text-slate-900 hover:underline">
                                {item.data.user?.name}
                            </h3>

                            {/* Share Info */}
                            <div className="mt-2 inline-flex flex-wrap items-center gap-1 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600 shadow-sm">
                                <span>shared</span>

                                <span className="cursor-pointer font-semibold text-slate-800 transition hover:text-blue-600 hover:underline">
                                   {post?.user?.name}
                                </span>

                                <span>'s post</span>

                                <span className="mx-1 text-slate-400">•</span>

                                <span>{timeAgo(item.created_at)}</span>

                                <Globe2
                                    size={13}
                                    className="ml-1 text-slate-500"
                                />
                            </div>

                            {/* Share Message */}
                            {item.data.message && (
                                <p className="mt-3 text-[15px] leading-7 whitespace-pre-line text-slate-800">
                                    {item.data.message}
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Post */}
            <PostCard
                item={item}
                post={displayPost}
                isShared={isShared}
                onLike={onLike}
                onComment={onComment}
                onShare={onShare}
            />

            <PostComments
                item={item}
                post={displayPost}
                auth={auth}
                isShared={item.type === 'share'}
                commentOpen={commentOpen}
                commentText={commentText}
                setCommentText={setCommentText}
                handleComment={onComment}
                onCommentSubmit={onCommentSubmit}
                handleReplySubmit={onReplySubmit}
            />
        </div>
    );
}
