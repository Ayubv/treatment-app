import { useState } from 'react';
import { timeAgo } from '@/lib/utils/timeAgo';

interface Props {
    item: any;
    post: any;
    auth: any;

    isShared: boolean;

    commentOpen: number | null;
    commentText: Record<number, string>;
    setCommentText: React.Dispatch<
        React.SetStateAction<Record<number, string>>
    >;

    handleComment: (id: number, isShared: boolean) => void;

    onCommentSubmit: (id: number, isShared: boolean) => void;

    handleReplySubmit: (
        commentId: number,
        reply: string,
        isShared: boolean,
    ) => void;
}
export default function PostComments({
   item,
    post,
    auth,
    isShared,
    commentOpen,
    commentText,
    setCommentText,
    handleComment,
    onCommentSubmit,
    handleReplySubmit,

}: Props) {
    const targetId = isShared ? item.data.id : post.id;
    const [replyingTo, setReplyingTo] = useState<number | null>(null);

    const [replyText, setReplyText] = useState<Record<number, string>>({});

    const handleCommentLike = async (commentId: number) => {
       // console.log('Like comment:', commentId);

        // Later:
        // await axios.post(`/comments/${commentId}/like`);
    };

    return (
        <>
            {/* Existing comments */}

            {post.comments?.length > 0 && (
                <div className="space-y-3 px-4 py-3">
                    {post.comments.map((comment: any) => (
                        <div key={comment.id} className="flex gap-3">
                            <img />

                            <div className="flex-1">
                                {/* Comment Bubble */}
                                <div className="rounded-2xl bg-gray-100 px-4 py-3">
                                    <h5 className="text-sm font-semibold">
                                        {comment.user.name}
                                    </h5>

                                    <p className="mt-1 text-sm">
                                        {comment.comment}
                                    </p>
                                </div>

                                {/* Like / Reply */}
                                <div className="mt-1 flex items-center gap-5 pl-2 text-xs text-gray-500">
                                    <span>{timeAgo(comment.created_at)}</span>

                                    <button
                                        onClick={() =>
                                            handleCommentLike(comment.id)
                                        }
                                        className="hover:text-blue-600"
                                    >
                                        Like
                                    </button>

                                    <button
                                        onClick={() =>
                                            setReplyingTo(comment.id)
                                        }
                                        className="hover:text-blue-600"
                                    >
                                        Reply
                                    </button>
                                </div>

                                {/* Reply Input */}
                                {replyingTo === comment.id && (
                                    <div className="mt-2 flex gap-2 pl-2">
                                        <input
                                            type="text"
                                            value={replyText[comment.id] || ''}
                                            onChange={(e) =>
                                                setReplyText((prev) => ({
                                                    ...prev,
                                                    [comment.id]:
                                                        e.target.value,
                                                }))
                                            }
                                            className="flex-1 rounded-full border px-4 py-2 text-sm"
                                        />

                                        <button
                                            onClick={() => {
                                                handleReplySubmit(
                                                    comment.id,
                                                    replyText[comment.id] || '',
                                                    isShared,
                                                );

                                                setReplyText((prev) => ({
                                                    ...prev,
                                                    [comment.id]: '',
                                                }));

                                                setReplyingTo(null);
                                            }}
                                        >
                                            Reply
                                        </button>
                                    </div>
                                )}

                                {/* 👇 Add replies HERE */}
                                {comment.replies?.length > 0 && (
                                    <div className="mt-3 ml-10 space-y-3">
                                        {comment.replies.map((reply: any) => (
                                            <div
                                                key={reply.id}
                                                className="flex gap-3"
                                            >
                                                <img
                                                    src={
                                                        reply.user?.avatar
                                                            ? `/storage/${reply.user.avatar}`
                                                            : `https://ui-avatars.com/api/?name=${encodeURIComponent(reply.user.name)}`
                                                    }
                                                    className="h-8 w-8 rounded-full object-cover"
                                                />

                                                <div className="flex-1">
                                                    <div className="rounded-2xl bg-gray-100 px-4 py-3">
                                                        <h5 className="text-sm font-semibold">
                                                            {reply.user.name}
                                                        </h5>

                                                        <p className="mt-1 text-sm">
                                                            {reply.comment}
                                                        </p>
                                                    </div>

                                                    <div className="mt-1 text-xs text-gray-500">
                                                        {timeAgo(
                                                            reply.created_at,
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Comment input */}

            {/* Comment input */}

            {commentOpen === targetId && (
                <div className="p-4">
                    <div className="flex gap-2">
                        <input
                            id={`comment-input-${targetId}`}
                            value={commentText[targetId] || ''}
                            onChange={(e) =>
                                setCommentText((prev) => ({
                                    ...prev,
                                    [targetId]: e.target.value,
                                }))
                            }
                            placeholder={`Comment as ${auth.user.name}...`}
                            className="flex-1 rounded-full border px-4 py-2"
                        />

                        <button
                            onClick={() => onCommentSubmit(targetId, isShared)}
                            disabled={!commentText[targetId]?.trim()}
                            className="rounded-full bg-blue-600 px-5 text-white"
                        >
                            Post
                        </button>
                    </div>
                </div>
            )}
        </>
    );
}
