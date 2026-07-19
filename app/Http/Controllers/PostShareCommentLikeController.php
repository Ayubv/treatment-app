<?php

namespace App\Http\Controllers;

use App\Models\PostShareComment;
use App\Models\PostShareCommentLike;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class PostShareCommentLikeController extends Controller
{
    /**
     * Display likes for a shared post comment.
     */
    public function index(PostShareComment $postShareComment)
    {
        return response()->json(
            $postShareComment->likes()
                ->with('user')
                ->latest()
                ->get()
        );
    }

    /**
     * Like / Unlike a shared post comment.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'post_share_comment_id' => [
                'required',
                'exists:post_share_comments,id',
            ],
        ]);

        $comment = PostShareComment::findOrFail(
            $validated['post_share_comment_id']
        );

        $like = PostShareCommentLike::where([
            'post_share_comment_id' => $comment->id,
            'user_id'               => Auth::id(),
        ])->first();

        if ($like) {

            $like->delete();

            return response()->json([
                'liked'       => false,
                'likes_count' => $comment->likes()->count(),
            ]);
        }

        PostShareCommentLike::create([
            'post_share_comment_id' => $comment->id,
            'user_id'               => Auth::id(),
        ]);

        return response()->json([
            'liked'       => true,
            'likes_count' => $comment->likes()->count(),
        ]);
    }

    /**
     * Remove a like.
     */
    public function destroy(PostShareCommentLike $postShareCommentLike)
    {
        $comment = $postShareCommentLike->comment;

        $postShareCommentLike->delete();

        return response()->json([
            'liked'       => false,
            'likes_count' => $comment->likes()->count(),
        ]);
    }
}