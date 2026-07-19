import {
    Heart,
    MessageCircle,
    Share2,
} from "lucide-react";



interface Props {
    postId: number;

    likesCount: number;
    commentsCount: number;
    sharesCount: number;

    isLiked: boolean;

    onLike: (postId: number) => void;
    onComment: (postId: number) => void;
    onShare: (postId: number) => void;
}

export default function PostActions({
    postId,
    likesCount,
    commentsCount,
    sharesCount,
    isLiked,
    onLike,
    onComment,
    onShare,
}: Props) {
    return (
        <>
            {/* Counts */}

            <div className="flex items-center justify-between border-t border-b border-slate-100 px-4 py-2 text-sm text-slate-500">

                <span>

                    {likesCount > 0 && (
                        <>
                            ❤️ {likesCount}
                        </>
                    )}

                </span>

                <span>

                    {commentsCount} Comments · {sharesCount} Shares

                </span>

            </div>

            {/* Actions */}

            <div className="grid grid-cols-3">

                <button
                    onClick={() => onLike(postId)}
                    className={`flex items-center justify-center gap-2 py-3 transition hover:bg-slate-100 ${
                        isLiked
                            ? "font-semibold text-[#1877F2]"
                            : "text-slate-600"
                    }`}
                >
                    <Heart
                        size={20}
                        fill={isLiked ? "#1877F2" : "none"}
                    />

                    Like

                </button>

                <button
                    onClick={() => onComment(postId)}
                    className="flex items-center justify-center gap-2 py-3 text-slate-600 transition hover:bg-slate-100"
                >
                    <MessageCircle size={20} />

                    Comment

                </button>

                <button
                    onClick={() => onShare(postId)}
                    className="flex items-center justify-center gap-2 py-3 text-slate-600 transition hover:bg-slate-100"
                >
                    <Share2 size={20} />

                    Share

                </button>

            </div>
        </>
    );
}