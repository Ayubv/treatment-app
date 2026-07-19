<?php

namespace App\Http\Controllers;

use App\Models\PostShare;
use App\Models\PostShareComment;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class PostShareCommentController extends Controller
{
    /**
     * Display comments for a shared post.
     */
    public function index(PostShare $postShare)
    {
        return response()->json(
            $postShare->comments()
                ->with([
                    'user',
                    'replies.user',
                    'likes',
                ])
                ->latest()
                ->get()
        );
    }

    /**
     * Store a comment or reply.
     */
    public function store(Request $request)
    {



        $validated = $request->validate([
            'post_share_id' => ['required', 'exists:post_shares,id'],
            'comment'       => ['required', 'string'],
            'parent_id'     => ['nullable', 'exists:post_share_comments,id'],
        ]);


        // dd([
        //     'validated' => $validated,
        //     'request' => $request->all(),
        //     'user_id' => Auth::id(),
        // ]);

        $comment = PostShareComment::create([
            'post_share_id' => $validated['post_share_id'],
            'user_id'       => Auth::id(),
            'parent_id'     => $validated['parent_id'] ?? null,
            'comment'       => $validated['comment'],
        ]);



        $comment->load([
            'user',
            'likes.user',
            'replies.user',
            'replies.likes.user',
        ]);

        $postShare = PostShare::findOrFail($validated['post_share_id']);

        return response()->json([
            'comments' => $postShare->comments()
                ->whereNull('parent_id')
                ->with([
                    'user',
                    'likes.user',
                    'replies.user',
                    'replies.likes.user',
                ])
                ->latest()
                ->get(),

            'comments_count' => $postShare->comments()->count(),
        ]);
    }

    /**
     * Update comment.
     */
    public function update(Request $request, PostShareComment $postShareComment)
    {
        abort_if(
            $postShareComment->user_id !== Auth::id(),
            403
        );

        $validated = $request->validate([
            'comment' => ['required', 'string'],
        ]);

        $postShareComment->update([
            'comment' => $validated['comment'],
        ]);

        return response()->json([
            'comment' => $postShareComment->fresh()->load('user'),
        ]);
    }

    /**
     * Delete comment.
     */
    public function destroy(PostShareComment $postShareComment)
    {
        abort_if(
            $postShareComment->user_id !== Auth::id(),
            403
        );

        $share = $postShareComment->share;

        $postShareComment->delete();

        return response()->json([
            'comments_count' => $share->comments()->count(),
        ]);
    }
}
