import { Head } from '@inertiajs/react';
import axios from 'axios';
import { useState } from 'react';

import CreatePostCard from '@/components/posts/CreatePostCard';
import CreatePostModal from '@/components/posts/CreatePostModal';
import FeedCard from '@/components/posts/FeedCard';

interface FeedItem {
    type: 'post' | 'share';

    created_at: string;

    data: any;
}

interface Activity {
    posts: number;
    likes: number;
    shares: number;
}

interface Props {
    auth: any;

    feed: FeedItem[];

    activity: Activity;

    handleReplySubmit: (commentId: number, reply: string) => void;
}

export default function Timeline({ auth, feed, activity }: Props) {
    /*
    |--------------------------------------------------------------------------
    | Create Post
    |--------------------------------------------------------------------------
    */

    const [openCreateModal, setOpenCreateModal] = useState(false);

    /*
    |--------------------------------------------------------------------------
    | Feed
    |--------------------------------------------------------------------------
    */

    const [timelineFeed, setTimelineFeed] = useState<FeedItem[]>(feed);

    console.log(timelineFeed);
    /*
    |--------------------------------------------------------------------------
    | Comment
    |--------------------------------------------------------------------------
    */

    const [commentOpen, setCommentOpen] = useState<number | null>(null);

    const [commentText, setCommentText] = useState<Record<number, string>>({});

    /*
    |--------------------------------------------------------------------------
    | Share
    |--------------------------------------------------------------------------
    */

    const [shareModalOpen, setShareModalOpen] = useState(false);

    const [selectedPost, setSelectedPost] = useState<number | null>(null);

    const [shareMessage, setShareMessage] = useState('');

    const [shareType, setShareType] = useState('timeline');

    const handleCreated = (newPost: FeedItem) => {
        setTimelineFeed((prev) => [newPost, ...prev]);
    };

    /*
    |--------------------------------------------------------------------------
    | Like
    |--------------------------------------------------------------------------
    */

    const handleLike = async (item: FeedItem) => {
        console.log('handleLike called', item);

        const isShare = item.type === 'share';

        try {
            if (isShare) {
                const { data } = await axios.post('/post-share-likes', {
                    post_share_id: item.data.id,
                });

                setTimelineFeed((prev) =>
                    prev.map((feedItem) =>
                        feedItem.type === 'share' &&
                        feedItem.data.id === item.data.id
                            ? {
                                  ...feedItem,
                                  data: {
                                      ...feedItem.data,
                                      likes_count: data.likes_count,
                                      is_liked: data.liked,
                                  },
                              }
                            : feedItem,
                    ),
                );
            } else {
                const { data } = await axios.post('/posts/like', {
                    post_id: item.data.id,
                });

                setTimelineFeed((prev) =>
                    prev.map((feedItem) =>
                        feedItem.type === 'post' &&
                        feedItem.data.id === item.data.id
                            ? {
                                  ...feedItem,
                                  data: {
                                      ...feedItem.data,
                                      likes_count: data.likes_count,
                                      is_liked: data.liked,
                                  },
                              }
                            : feedItem,
                    ),
                );
            }
        } catch (error) {
            console.error(error);
        }
    };

    /*
    |--------------------------------------------------------------------------
    | Comment
    |--------------------------------------------------------------------------
    */

    const handleComment = (postId: number) => {
        setCommentOpen((prev) => (prev === postId ? null : postId));

        setTimeout(() => {
            document.getElementById(`comment-input-${postId}`)?.focus();
        }, 100);
    };

    const handleCommentSubmit = async (item: FeedItem) => {
        const id = item.type === 'share' ? item.data.id : item.data.id;

        const text = commentText[id];

        if (!text?.trim()) {
            return;
        }

        try {
            let data;

            if (item.type === 'share') {
                const response = await axios.post('/post-share-comments', {
                    post_share_id: item.data.id,
                    comment: text,
                });

                data = response.data;
            } else {
                const response = await axios.post('/post-comments', {
                    post_id: item.data.id,
                    comment: text,
                });

                data = response.data;
            }

            setTimelineFeed((prev) =>
                prev.map((feedItem) => {
                    // Original post
                    if (
                        feedItem.type === 'post' &&
                        item.type === 'post' &&
                        feedItem.data.id === item.data.id
                    ) {
                        return {
                            ...feedItem,
                            data: {
                                ...feedItem.data,
                                comments_count: data.comments_count,
                                comments: [
                                    ...(feedItem.data.comments ?? []),
                                    data.comment,
                                ],
                            },
                        };
                    }

                    // Shared post
                    if (
                        feedItem.type === 'share' &&
                        item.type === 'share' &&
                        feedItem.data.id === item.data.id
                    ) {
                        return {
                            ...feedItem,
                            data: {
                                ...feedItem.data,
                                comments_count: data.comments_count,
                                comments: [
                                    ...(feedItem.data.comments ?? []),
                                    data.comment,
                                ],
                            },
                        };
                    }

                    return feedItem;
                }),
            );

            setCommentText((prev) => ({
                ...prev,
                [id]: '',
            }));

            setCommentOpen(null);
        } catch (error) {
            console.error(error);
        }
    };

    /*
    |--------------------------------------------------------------------------
    | Share
    |--------------------------------------------------------------------------
    */

    const openShareModal = (postId: number) => {
        setSelectedPost(postId);

        setShareModalOpen(true);
    };

    const handleShare = async () => {
        if (!selectedPost) {
            return;
        }

        try {
            const { data } = await axios.post('/post-shares', {
                post_id: selectedPost,
                message: shareMessage,
                share_type: shareType,
            });

            setTimelineFeed((prev) =>
                prev.map((item) => {
                    if (item.type === 'post' && item.data.id === selectedPost) {
                        return {
                            ...item,
                            data: {
                                ...item.data,
                                shares_count: data.shares_count,
                            },
                        };
                    }

                    if (
                        item.type === 'share' &&
                        item.data.post.id === selectedPost
                    ) {
                        return {
                            ...item,
                            data: {
                                ...item.data,
                                post: {
                                    ...item.data.post,
                                    shares_count: data.shares_count,
                                },
                            },
                        };
                    }

                    return item;
                }),
            );

            setShareModalOpen(false);

            setShareMessage('');

            setShareType('timeline');

            setSelectedPost(null);
        } catch (error) {
            console.error(error);
        }
    };

    // reply submit

    const handleReplySubmit = async (
        item: FeedItem,
        commentId: number,
        reply: string,
    ) => {
        if (!reply.trim()) {
            return;
        }

        try {
            let data;

            if (item.type === 'share') {
                const response = await axios.post(
                    `/post-share-comments/${commentId}/reply`,
                    {
                        comment: reply,
                    },
                );

                data = response.data;
            } else {
                const response = await axios.post(
                    `/post-comments/${commentId}/reply`,
                    {
                        comment: reply,
                    },
                );

                data = response.data;
            }

            const newReply = data.reply;

            setTimelineFeed((prev) =>
                prev.map((feedItem) => {
                    // Original Post
                    if (
                        feedItem.type === 'post' &&
                        item.type === 'post' &&
                        feedItem.data.id === newReply.post_id
                    ) {
                        return {
                            ...feedItem,
                            data: {
                                ...feedItem.data,
                                comments: feedItem.data.comments.map(
                                    (comment: any) =>
                                        comment.id === newReply.parent_id
                                            ? {
                                                  ...comment,
                                                  replies: [
                                                      ...(comment.replies ??
                                                          []),
                                                      newReply,
                                                  ],
                                              }
                                            : comment,
                                ),
                            },
                        };
                    }

                    // Shared Post
                    if (
                        feedItem.type === 'share' &&
                        item.type === 'share' &&
                        feedItem.data.id === newReply.post_share_id
                    ) {
                        return {
                            ...feedItem,
                            data: {
                                ...feedItem.data,
                                comments: feedItem.data.comments.map(
                                    (comment: any) =>
                                        comment.id === newReply.parent_id
                                            ? {
                                                  ...comment,
                                                  replies: [
                                                      ...(comment.replies ??
                                                          []),
                                                      newReply,
                                                  ],
                                              }
                                            : comment,
                                ),
                            },
                        };
                    }

                    return feedItem;
                }),
            );
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <>
            <Head title="Timeline" />

            <div className="min-h-screen bg-[#F0F2F5]">
                <div className="mx-auto max-w-7xl px-4 py-6">
                    <div className="grid grid-cols-12 gap-6">
                        {/* Left Sidebar */}
                        <aside className="col-span-3 hidden lg:block">
                            <div className="sticky top-20 space-y-4">
                                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                                    {/* Top Accent */}
                                    <div className="h-2 bg-gradient-to-r from-emerald-500 via-green-500 to-lime-400"></div>

                                    <div className="p-6">
                                        <div className="flex items-center gap-4">
                                            {/* Avatar */}
                                            <div className="relative">
                                                <img
                                                    src={
                                                        auth.user.avatar
                                                            ? `/storage/${auth.user.avatar}`
                                                            : `https://ui-avatars.com/api/?name=${encodeURIComponent(
                                                                  auth.user
                                                                      .name,
                                                              )}&background=10b981&color=ffffff&size=300`
                                                    }
                                                    alt={auth.user.name}
                                                    className="h-16 w-16 rounded-full border-4 border-white object-cover shadow-lg ring-2 ring-emerald-100"
                                                />

                                                {/* Online Status */}
                                                <span className="absolute right-1 bottom-1 h-4 w-4 rounded-full border-2 border-white bg-green-500"></span>
                                            </div>

                                            {/* User Info */}
                                            <div className="flex-1">
                                                <h2 className="text-lg font-bold text-slate-800">
                                                    {auth.user.name}
                                                </h2>

                                                <p className="mt-1 text-sm text-slate-500">
                                                    Welcome back 👋
                                                </p>
                                            </div>
                                        </div>

                                        {/* Divider */}
                                        <div className="my-5 border-t border-slate-200"></div>

                                        {/* Stats */}
                                        <div className="grid grid-cols-3 gap-3">
                                            <div className="rounded-xl bg-emerald-50 p-3 text-center">
                                                <p className="text-2xl font-bold text-emerald-600">
                                                    {activity.posts}
                                                </p>
                                                <p className="text-xs font-medium text-slate-600">
                                                    Posts
                                                </p>
                                            </div>

                                            <div className="rounded-xl bg-blue-50 p-3 text-center">
                                                <p className="text-2xl font-bold text-blue-600">
                                                    {activity.likes}
                                                </p>
                                                <p className="text-xs font-medium text-slate-600">
                                                    Likes
                                                </p>
                                            </div>

                                            <div className="rounded-xl bg-purple-50 p-3 text-center">
                                                <p className="text-2xl font-bold text-purple-600">
                                                    {activity.shares}
                                                </p>
                                                <p className="text-xs font-medium text-slate-600">
                                                    Shares
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </aside>

                        {/* Timeline */}
                        <main className="col-span-12 space-y-5 lg:col-span-6">
                            <CreatePostCard
                                onCreate={() => setOpenCreateModal(true)}
                            />

                            {timelineFeed.map((item) => (
                                <FeedCard
                                    key={`${item.type}-${item.data.id}`}
                                    item={item}
                                    auth={auth}
                                    commentOpen={commentOpen}
                                    commentText={commentText}
                                    setCommentText={setCommentText}
                                    onLike={() => handleLike(item)}
                                    onComment={handleComment}
                                    onCommentSubmit={() =>
                                        handleCommentSubmit(item)
                                    }
                                    onReplySubmit={(
                                        commentId: number,
                                        reply: string,
                                    ) =>
                                        handleReplySubmit(
                                            item,
                                            commentId,
                                            reply,
                                        )
                                    }
                                    onShare={openShareModal}
                                />
                            ))}
                        </main>

                        {/* Right Sidebar */}
                        <aside className="col-span-3 hidden lg:block">
                            <div className="sticky top-20">
                                <div className="rounded-xl bg-white p-5 shadow">
                                    <h2 className="mb-4 text-lg font-bold">
                                        Activity
                                    </h2>

                                    <div className="space-y-3">
                                        <div className="flex justify-between">
                                            <span>Posts</span>
                                            <span className="font-semibold">
                                                {activity.posts}
                                            </span>
                                        </div>

                                        <div className="flex justify-between">
                                            <span>Likes</span>
                                            <span className="font-semibold">
                                                {activity.likes}
                                            </span>
                                        </div>

                                        <div className="flex justify-between">
                                            <span>Shares</span>
                                            <span className="font-semibold">
                                                {activity.shares}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </aside>
                    </div>
                </div>
            </div>

            {/* Create Post Modal */}

            <CreatePostModal
                open={openCreateModal}
                onClose={() => setOpenCreateModal(false)}
                auth={auth}
                onCreated={handleCreated}
            />

            {/* Share Modal */}

            {shareModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
                    <div className="w-full max-w-lg rounded-2xl bg-white shadow-2xl">
                        <div className="border-b p-4 text-center text-xl font-semibold">
                            Share Post
                        </div>

                        <div className="space-y-5 p-6">
                            <textarea
                                rows={4}
                                value={shareMessage}
                                onChange={(e) =>
                                    setShareMessage(e.target.value)
                                }
                                placeholder="Say something about this..."
                                className="w-full resize-none rounded-xl border p-3 outline-none focus:border-[#1877F2]"
                            />

                            <select
                                value={shareType}
                                onChange={(e) => setShareType(e.target.value)}
                                className="w-full rounded-xl border p-3"
                            >
                                <option value="timeline">Timeline</option>
                                <option value="group">Group</option>
                                <option value="page">Page</option>
                                <option value="message">Message</option>
                            </select>
                        </div>

                        <div className="flex justify-end gap-3 border-t p-4">
                            <button
                                onClick={() => {
                                    setShareModalOpen(false);
                                    setSelectedPost(null);
                                }}
                                className="rounded-lg border px-5 py-2"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={handleShare}
                                className="rounded-lg bg-[#1877F2] px-6 py-2 font-semibold text-white transition hover:bg-[#166FE5]"
                            >
                                Share Now
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
