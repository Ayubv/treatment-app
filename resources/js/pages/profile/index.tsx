import { Head } from '@inertiajs/react';
import axios from 'axios';
import { Camera, MoreHorizontal } from 'lucide-react'; // Make sure to install lucide-react

//import { ThumbsUp, MessageSquare } from 'lucide-react';

import { useState } from 'react';
//import { AiFillLike } from 'react-icons/ai';
//import { IoMdSend } from 'react-icons/io';
import CreatePostCard from '@/components/posts/CreatePostCard';
import CreatePostModal from '@/components/posts/CreatePostModal';

import FeedCard from '@/components/posts/FeedCard';

import type { User } from '@/types';

interface FeedItem {
    type: 'post' | 'share';
    created_at: string;
    data: any;
}

interface Activity {
    posts: number;
    likes: number;
    shares: number;
    friends: number;
}

interface Props {
    auth: {
        user: User;
    };

    user: User;

    feed: FeedItem[];

    activity: Activity;
}
export default function Index({ auth, user, feed, activity }: Props) {
    // Create Post Modal
    const [openCreateModal, setOpenCreateModal] = useState(false);

    // Feed
    const [timelineFeed, setTimelineFeed] = useState(feed ?? []);

    //console.log(timelineFeed);

    // Comments
    const [commentOpen, setCommentOpen] = useState<number | null>(null);
    const [commentText, setCommentText] = useState<Record<number, string>>({});

    // Share
    const [, setSelectedPost] = useState<number | null>(null);
    const [, setShareModalOpen] = useState(false);
    //const [, setShareMessage] = useState('');
    //const [, setShareType] = useState('timeline');

    const handleCreated = (newPost: FeedItem) => {
        setTimelineFeed((prev) => [newPost, ...prev]);
    };

    const openShareModal = (postId: number) => {
        setSelectedPost(postId);
        setShareModalOpen(true);
    };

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

    // Comment

    const handleComment = (postId: number) => {
        setCommentOpen((prev) => (prev === postId ? null : postId));

        setTimeout(() => {
            document.getElementById(`comment-input-${postId}`)?.focus();
        }, 100);
    };

    // handlecommentSubmit
    const handleCommentSubmit = async (postId: number) => {
        const text = commentText[postId];

        if (!text?.trim()) {
            return;
        }

        try {
            const { data } = await axios.post('/post-comments', {
                post_id: postId,
                comment: text,
            });

            setTimelineFeed((prev) =>
                prev.map((item) => {
                    if (item.type === 'post' && item.data.id === postId) {
                        return {
                            ...item,
                            data: {
                                ...item.data,
                                comments_count: data.comments_count,
                                comments: [
                                    ...(item.data.comments ?? []),
                                    data.comment,
                                ],
                            },
                        };
                    }

                    if (
                        item.type === 'share' &&
                        item.data.post &&
                        item.data.post.id === postId
                    ) {
                        return {
                            ...item,
                            data: {
                                ...item.data,
                                post: {
                                    ...item.data.post,
                                    comments_count: data.comments_count,
                                    comments: [
                                        ...(item.data.post.comments ?? []),
                                        data.comment,
                                    ],
                                },
                            },
                        };
                    }

                    return item;
                }),
            );

            setCommentText((prev) => ({
                ...prev,
                [postId]: '',
            }));
        } catch (error) {
            console.error(error);
        }
    };

    const handleReplySubmit = async (commentId: number, reply: string) => {
        if (!reply.trim()) {
            return;
        }

        try {
            const { data } = await axios.post(
                `/post-comments/${commentId}/reply`,
                {
                    comment: reply,
                },
            );

            setTimelineFeed((prev) =>
                prev.map((item) => ({
                    ...item,
                    data:
                        item.type === 'post'
                            ? {
                                  ...item.data,
                                  comments: item.data.comments.map((c: any) =>
                                      c.id === commentId
                                          ? {
                                                ...c,
                                                replies: [
                                                    ...(c.replies || []),
                                                    data.reply,
                                                ],
                                            }
                                          : c,
                                  ),
                              }
                            : {
                                  ...item.data,
                                  post: {
                                      ...item.data.post,
                                      comments: item.data.post.comments.map(
                                          (c: any) =>
                                              c.id === commentId
                                                  ? {
                                                        ...c,
                                                        replies: [
                                                            ...(c.replies ||
                                                                []),
                                                            data.reply,
                                                        ],
                                                    }
                                                  : c,
                                      ),
                                  },
                              },
                })),
            );
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <>
            <Head title={`${user.name}'Profile`} />

            <div className="mx-auto max-w-5xl pb-10">
                {/* ===========================
                 Profile Header
                    =========================== */}
                <div className="overflow-hidden rounded-3xl bg-white shadow-xl">
                    {/* Cover */}
                    <div className="relative h-[380px] overflow-hidden">
                        <img
                            src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1800&q=90"
                            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                            alt="Cover"
                        />

                        {/* Gradient */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />

                        {/* Decorative blur */}
                        <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-emerald-400/20 blur-3xl"></div>
                        <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-lime-300/20 blur-3xl"></div>

                        {/* Edit button */}
                        <button className="absolute right-6 bottom-6 flex items-center gap-2 rounded-2xl border border-white/20 bg-white/80 px-5 py-3 font-semibold text-slate-700 shadow-xl backdrop-blur-md transition hover:bg-white">
                            <Camera size={18} />
                            Edit Cover
                        </button>
                    </div>

                    {/* Profile Section */}
                    <div className="relative px-8 pb-6">
                        <div className="-mt-24 flex flex-col items-center gap-6 md:flex-row md:items-end">
                            {/* Avatar */}
                            <div className="relative">
                                <img
                                    src={
                                        user.avatar
                                            ? `/storage/${user.avatar}`
                                            : `https://ui-avatars.com/api/?name=${encodeURIComponent(
                                                  user.name,
                                              )}&background=10b981&color=ffffff&size=400`
                                    }
                                    alt={user.name}
                                    className="h-44 w-44 rounded-full border-[6px] border-white object-cover shadow-2xl"
                                />

                                {/* Online */}
                                <span className="absolute right-5 bottom-5 h-7 w-7 rounded-full border-4 border-white bg-green-500 shadow-lg"></span>

                                {/* Camera */}
                                <button className="absolute right-0 bottom-0 rounded-full bg-white p-3 shadow-lg transition hover:scale-105 hover:bg-slate-100">
                                    <Camera size={20} />
                                </button>
                            </div>

                            {/* Name */}
                            <div className="flex-1 text-center md:text-left">
                                <h1 className="text-4xl font-bold tracking-tight text-slate-900">
                                    {user.name}
                                </h1>

                                <p className="mt-2 text-lg text-slate-500">
                                    {activity.friends ?? 0} Friends
                                </p>
                            </div>

                            {/* Actions */}
                            <div className="flex gap-3">
                                <button className="rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white shadow-md transition hover:bg-emerald-700">
                                    Edit Profile
                                </button>

                                <button className="rounded-xl border bg-slate-100 p-3 transition hover:bg-slate-200">
                                    <MoreHorizontal />
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Navigation */}
                    <div className="border-t border-slate-200">
                        <div className="flex overflow-x-auto">
                            {[
                                'Posts',
                                'About',
                                'Friends',
                                'Photos',
                                'Videos',
                                'Reels',
                            ].map((item, index) => (
                                <button
                                    key={item}
                                    className={`relative px-8 py-5 text-sm font-semibold transition ${
                                        index === 0
                                            ? 'text-emerald-600'
                                            : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                                    }`}
                                >
                                    {item}

                                    {index === 0 && (
                                        <span className="absolute bottom-0 left-0 h-1 w-full rounded-full bg-emerald-600"></span>
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* 2. Main Content Area */}
                <div className="mx-auto mt-4 grid max-w-5xl grid-cols-1 gap-4 md:grid-cols-12">
                    {/* Left Sidebar (Intro/Bio) */}
                    <div className="space-y-4 md:col-span-5">
                        <div className="rounded-xl bg-white p-4 shadow">
                            <h2 className="mb-3 text-xl font-bold">Intro</h2>
                            <p className="text-center text-sm">
                                Lives in Bogura, Bangladesh
                            </p>
                            <button className="mt-3 w-full rounded-lg bg-gray-100 py-2 font-semibold">
                                Edit Bio
                            </button>
                        </div>
                    </div>

                    {/* Right Feed (Posts) */}
                    <div className="space-y-4 md:col-span-7">
                        <CreatePostCard
                            onCreate={() => setOpenCreateModal(true)}
                        />

                        {timelineFeed.map((item) => (
                            <FeedCard
                                key={`${item.type}-${
                                    item.type === 'post'
                                        ? item.data.id
                                        : item.data.id
                                }`}
                                item={item}
                                auth={auth}
                                commentOpen={commentOpen}
                                commentText={commentText}
                                setCommentText={setCommentText}
                                onLike={handleLike}
                                onComment={handleComment}
                                onCommentSubmit={handleCommentSubmit}
                                onShare={openShareModal}
                                onReplySubmit={handleReplySubmit}
                            />
                        ))}
                    </div>
                </div>
            </div>
            <CreatePostModal
                open={openCreateModal}
                onClose={() => setOpenCreateModal(false)}
                auth={auth}
                onCreated={handleCreated}
            />
        </>
    );
}
