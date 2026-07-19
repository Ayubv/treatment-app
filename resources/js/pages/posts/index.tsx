import { Link } from '@inertiajs/react';
import { Head } from '@inertiajs/react';

import axios from 'axios';
import { useState } from 'react';
import { toast } from 'sonner';
import { index as profileIndex } from '@/actions/App/Http/Controllers/ProfileController';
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

    //console.log(timelineFeed);
    /*
    |--------------------------------------------------------------------------
    | Comment
    |--------------------------------------------------------------------------
    */

    const [openComments, setOpenComments] = useState<number | null>(null);

    const [commentText, setCommentText] = useState<Record<number, string>>({});

    /*
    |--------------------------------------------------------------------------
    | Share
    |--------------------------------------------------------------------------
    */

    const [shareModalOpen, setShareModalOpen] = useState(false);

    const [selectedPost, setSelectedPost] = useState<{
        id: number;
        isShared: boolean;
    } | null>(null);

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
    const handleLike = async (id: number, isShared: boolean) => {
        try {
            const response = isShared
                ? await axios.post('/post-share-likes', {
                      post_share_id: id,
                  })
                : await axios.post('/posts/like', {
                      post_id: id,
                  });

            const { data } = response;

            setTimelineFeed((prev) =>
                prev.map((feed) => {
                    if (
                        isShared &&
                        feed.type === 'share' &&
                        feed.data.id === id
                    ) {
                        return {
                            ...feed,
                            data: {
                                ...feed.data,
                                likes_count: data.likes_count,
                                is_liked: data.liked,
                            },
                        };
                    }

                    if (
                        !isShared &&
                        feed.type === 'post' &&
                        feed.data.id === id
                    ) {
                        return {
                            ...feed,
                            data: {
                                ...feed.data,
                                likes_count: data.likes_count,
                                is_liked: data.liked,
                            },
                        };
                    }

                    return feed;
                }),
            );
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
        setOpenComments(openComments === postId ? null : postId);
    };

    const handleCommentSubmit = async (postId: number) => {
        const comment = commentText[postId];

        if (!comment?.trim()) {
            return;
        }

        try {
            const { data } = await axios.post('/post-comments', {
                post_id: postId,
                comment,
            });

            setTimelineFeed((prev) =>
                prev.map((item) => {
                    if (item.type === 'post' && item.data.id === postId) {
                        return {
                            ...item,
                            data: {
                                ...item.data,
                                comments: [
                                    ...(item.data.comments || []),
                                    data.comment,
                                ],
                                comments_count: data.comments_count,
                            },
                        };
                    }

                    const post =
                        item.type === 'post'
                            ? item.data
                            : (item.data.post ??
                              item.data.parentShare?.post ??
                              null);

                    if (!post) {
                        return item;
                    }

                    return item;
                }),
            );

            setCommentText((prev) => ({
                ...prev,
                [postId]: '',
            }));

            setOpenComments(null);
        } catch (error) {
            console.error(error);
        }
    };
    /*
    |--------------------------------------------------------------------------
    | Share
    |--------------------------------------------------------------------------
    */

    const openShareModal = (id: number, isShared: boolean) => {
        setSelectedPost({
            id,
            isShared,
        });

        setShareModalOpen(true);
    };

    // shareOpenModal

    const handleShare = async () => {
        if (!selectedPost) {
            return;
        }

        const toastId = toast.loading('Posting...');

        try {
            const payload: any = {
                message: shareMessage,
                share_type: shareType,
            };

            // Original post
            if (!selectedPost.isShared) {
                payload.post_id = selectedPost.id;
            }
            // Shared post
            else {
                payload.parent_share_id = selectedPost.id;
            }

            const { data } = await axios.post('/post-shares', payload);

            const sharedItem = data.feedItem;

            setTimelineFeed((prev) => {
                const updated = prev.map((item) => {
                    // Original Post
                    if (
                        !selectedPost.isShared &&
                        item.type === 'post' &&
                        item.data.id === selectedPost.id
                    ) {
                        return {
                            ...item,
                            data: {
                                ...item.data,
                                shares_count: data.shares_count,
                            },
                        };
                    }

                    // Existing shares of that original post
                    if (
                        !selectedPost.isShared &&
                        item.type === 'share' &&
                        item.data.post?.id === selectedPost.id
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

                    // Sharing an already shared post
                    if (
                        selectedPost.isShared &&
                        item.type === 'share' &&
                        item.data.id === selectedPost.id
                    ) {
                        return {
                            ...item,
                            data: {
                                ...item.data,
                                shares_count: (item.data.shares_count ?? 0) + 1,
                            },
                        };
                    }

                    return item;
                });

                // Facebook behaviour: newest share appears at the top
                return [sharedItem, ...updated];
            });

            toast.success('Shared to your profile.', {
                id: toastId,
            });

            setShareModalOpen(false);
            setSelectedPost(null);
            setShareMessage('');
            setShareType('timeline');
        } catch (error) {
            console.error(error);

            toast.error('Failed to share post.', {
                id: toastId,
            });
        }
    };

    // reply view
    const handleReplySubmit = async (commentId: number, reply: string) => {
        if (!reply.trim()) {
            return;
        }

        const { data } = await axios.post(`/post-comments/${commentId}/reply`, {
            comment: reply,
        });

        const newReply = data?.reply;

        setTimelineFeed((prev) =>
            prev.map((item) => {
                const post = item.type === 'post' ? item.data : item.data.post;

                if (post.id !== newReply.post_id) {
                    return item;
                }

                const updatedComments = post.comments.map((comment: any) => {
                    if (comment.id !== newReply.parent_id) {
                        return comment;
                    }

                    return {
                        ...comment,
                        replies: [...(comment.replies ?? []), newReply],
                    };
                });

                if (item.type === 'post') {
                    return {
                        ...item,
                        data: {
                            ...post,
                            comments: updatedComments,
                        },
                    };
                }

                return {
                    ...item,
                    data: {
                        ...item.data,
                        post: {
                            ...post,
                            comments: updatedComments,
                        },
                    },
                };
            }),
        );
    };

    return (
        <>
            <Head title="Post" />

            <div className="min-h-screen bg-[#F0F2F5]">
                <div className="mx-auto max-w-7xl px-4 py-6">
                    <div className="grid grid-cols-12 gap-6">
                        {/* Left Sidebar */}
                        <aside className="col-span-3 hidden lg:block">
                            <div className="sticky top-20 space-y-4">
                                <div className="rounded-xl bg-white p-5 shadow">
                                    <div className="flex items-center gap-4">
                                        {/* Avatar */}
                                        <div className="group relative">
                                            {/* Gradient Ring */}
                                            <div className="rounded-full bg-gradient-to-br from-emerald-500 via-green-500 to-lime-400 p-[3px] shadow-xl transition duration-300 group-hover:scale-105">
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
                                                    className="h-16 w-16 rounded-full border-2 border-white bg-white object-cover"
                                                />
                                            </div>

                                            {/* Online Status */}
                                            <span className="absolute right-1 bottom-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-white bg-white shadow-md">
                                                <span className="h-3 w-3 animate-pulse rounded-full bg-green-500"></span>
                                            </span>
                                        </div>

                                        {/* User Info */}
                                        <div className="flex-1">
                                            <h2 className="text-xl font-bold tracking-tight text-slate-800">
                                                {auth.user.name}
                                            </h2>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </aside>

                        {/* Post view */}
                        <main className="col-span-12 space-y-5 lg:col-span-6">
                            <CreatePostCard
                                onCreate={() => setOpenCreateModal(true)}
                            />

                            {timelineFeed
                                .filter(
                                    (item) => item && item.type && item.data,
                                )
                                .map((item) => (
                                    <FeedCard
                                        key={`${item.type}-${item.data.id}`}
                                        item={item}
                                        auth={auth}
                                        commentOpen={openComments}
                                        commentText={commentText}
                                        setCommentText={setCommentText}
                                        onLike={handleLike}
                                        onComment={handleComment}
                                        onCommentSubmit={handleCommentSubmit}
                                        onShare={openShareModal}
                                        onReplySubmit={handleReplySubmit}
                                    />
                                ))}
                        </main>

                        {/* RIGHT SIDEBAR */}
                        <aside className="hidden lg:col-span-3 lg:block">
                            <div className="sticky top-20 space-y-4">
                                {/* Profile Card */}
                                <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
                                    <div className="flex items-center gap-4 p-5">
                                        <img
                                            src={
                                                auth.user.avatar
                                                    ? `/storage/${auth.user.avatar}`
                                                    : `https://ui-avatars.com/api/?name=${encodeURIComponent(auth.user.name)}`
                                            }
                                            className="h-16 w-16 rounded-full border-2 border-[#1877F2] object-cover"
                                            alt={auth.user.name}
                                        />

                                        <div>
                                            <Link
                                                href={profileIndex()}
                                                className="block rounded-lg p-2 transition hover:bg-gray-50"
                                            >
                                                <h2 className="text-lg font-bold text-gray-900">
                                                    {auth.user.name}
                                                </h2>

                                                <p className="text-sm text-gray-500">
                                                    View your profile
                                                </p>
                                            </Link>
                                        </div>
                                    </div>
                                </div>

                                {/* Shortcuts */}
                                <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
                                    <div className="border-b px-5 py-4">
                                        <h2 className="text-lg font-bold text-gray-800">
                                            Shortcuts
                                        </h2>
                                    </div>

                                    <div className="p-2">
                                        <button className="flex w-full items-center gap-4 rounded-xl px-4 py-3 transition hover:bg-gray-100">
                                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-xl">
                                                📝
                                            </div>

                                            <div className="text-left">
                                                <div className="font-semibold">
                                                    My Posts
                                                </div>

                                                <div className="text-xs text-gray-500">
                                                    Manage your posts
                                                </div>
                                            </div>
                                        </button>

                                        <button className="flex w-full items-center gap-4 rounded-xl px-4 py-3 transition hover:bg-gray-100">
                                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-100 text-xl">
                                                ❤️
                                            </div>

                                            <div className="text-left">
                                                <div className="font-semibold">
                                                    Liked Posts
                                                </div>

                                                <div className="text-xs text-gray-500">
                                                    Posts you liked
                                                </div>
                                            </div>
                                        </button>

                                        <button className="flex w-full items-center gap-4 rounded-xl px-4 py-3 transition hover:bg-gray-100">
                                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-xl">
                                                🔄
                                            </div>

                                            <div className="text-left">
                                                <div className="font-semibold">
                                                    Shared Posts
                                                </div>

                                                <div className="text-xs text-gray-500">
                                                    Your shared content
                                                </div>
                                            </div>
                                        </button>
                                    </div>
                                </div>

                                {/* Activity */}
                                <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
                                    <div className="border-b border-gray-100 px-5 py-4">
                                        <h3 className="text-lg font-bold text-gray-800">
                                            Your Activity
                                        </h3>

                                        <p className="mt-1 text-sm text-gray-500">
                                            Overview of your social activity
                                        </p>
                                    </div>

                                    <div className="space-y-3 p-4">
                                        {/* Posts */}
                                        <button className="flex w-full items-center justify-between rounded-xl p-3 transition hover:bg-gray-50">
                                            <div className="flex items-center gap-3">
                                                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-100">
                                                    📝
                                                </div>

                                                <div className="text-left">
                                                    <p className="font-semibold text-gray-800">
                                                        Posts
                                                    </p>

                                                    <p className="text-xs text-gray-500">
                                                        Published posts
                                                    </p>
                                                </div>
                                            </div>

                                            <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-bold text-[#1877F2]">
                                                {activity.posts}
                                            </span>
                                        </button>

                                        {/* Likes */}
                                        <button className="flex w-full items-center justify-between rounded-xl p-3 transition hover:bg-gray-50">
                                            <div className="flex items-center gap-3">
                                                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-red-100">
                                                    ❤️
                                                </div>

                                                <div className="text-left">
                                                    <p className="font-semibold text-gray-800">
                                                        Likes
                                                    </p>

                                                    <p className="text-xs text-gray-500">
                                                        Posts you've liked
                                                    </p>
                                                </div>
                                            </div>

                                            <span className="rounded-full bg-red-100 px-3 py-1 text-sm font-bold text-red-500">
                                                {activity.likes}
                                            </span>
                                        </button>

                                        {/* Shares */}
                                        <button className="flex w-full items-center justify-between rounded-xl p-3 transition hover:bg-gray-50">
                                            <div className="flex items-center gap-3">
                                                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-green-100">
                                                    🔄
                                                </div>

                                                <div className="text-left">
                                                    <p className="font-semibold text-gray-800">
                                                        Shares
                                                    </p>

                                                    <p className="text-xs text-gray-500">
                                                        Shared with others
                                                    </p>
                                                </div>
                                            </div>

                                            <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-bold text-green-600">
                                                {activity.shares}
                                            </span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </aside>
                    </div>
                </div>

                {/* Mobile Bottom Menu */}

                <div className="fixed right-0 bottom-0 left-0 z-50 border-t bg-white shadow lg:hidden">
                    <div className="grid grid-cols-3">
                        <button className="flex flex-col items-center py-3 text-sm font-medium text-gray-700">
                            📷
                            <span>Gallery</span>
                        </button>

                        <button className="flex flex-col items-center py-3 text-sm font-medium text-[#1877F2]">
                            🏠
                            <span>Feed</span>
                        </button>

                        <button className="flex flex-col items-center py-3 text-sm font-medium text-gray-700">
                            📝
                            <span>My Posts</span>
                        </button>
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

                        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md">
                            {/* Compact Cover */}
                            <div className="relative h-10 bg-gradient-to-r from-blue-600 via-sky-500 to-cyan-400" />

                            <div className="relative px-4 pb-4">
                                {/* Avatar */}
                                <div className="-mt-8 flex flex-col items-center">
                                    <div className="relative">
                                        <img
                                            src={
                                                auth.user.avatar
                                                    ? `/storage/${auth.user.avatar}`
                                                    : `https://ui-avatars.com/api/?name=${encodeURIComponent(auth.user.name)}&background=1877F2&color=fff`
                                            }
                                            alt={auth.user.name}
                                            className="h-16 w-16 rounded-full border-4 border-white object-cover shadow-lg"
                                        />

                                        <span className="absolute right-1 bottom-1 h-3.5 w-3.5 rounded-full border-2 border-white bg-green-500"></span>
                                    </div>

                                    <h2 className="mt-2 text-lg font-bold text-slate-900">
                                        {auth.user.name}
                                    </h2>
                                </div>

                                {/* Stats */}
                                <div className="mt-4 grid grid-cols-3 rounded-lg bg-slate-50 py-2">
                                    <div className="text-center">
                                        <h3 className="text-lg font-bold text-[#1877F2]">
                                            {activity.posts}
                                        </h3>
                                        <p className="text-xs text-slate-500">
                                            Posts
                                        </p>
                                    </div>

                                    <div className="border-x border-slate-200 text-center">
                                        <h3 className="text-lg font-bold text-pink-500">
                                            {activity.likes}
                                        </h3>
                                        <p className="text-xs text-slate-500">
                                            Likes
                                        </p>
                                    </div>

                                    <div className="text-center">
                                        <h3 className="text-lg font-bold text-emerald-500">
                                            {activity.shares}
                                        </h3>
                                        <p className="text-xs text-slate-500">
                                            Shares
                                        </p>
                                    </div>
                                </div>
                            </div>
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
                                className="cursor-pointer rounded-lg bg-[#1877F2] px-6 py-2 font-semibold text-white hover:bg-[#166FE5]"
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
