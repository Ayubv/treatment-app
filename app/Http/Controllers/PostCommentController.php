<?php

namespace App\Http\Controllers;

use App\Models\Post;
use App\Models\PostComment;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class PostCommentController extends Controller
{
    /**
     * Display comments of a post.
     */
    public function index(Post $post)
    {
        $comments = PostComment::with('user', 'replies.user')
            ->where('post_id', $post->id)
            ->whereNull('parent_id')
            ->latest()
            ->get();

        return response()->json($comments);
    }

    /**
     * Not used.
     */
    public function create()
    {
        abort(404);
    }


public function reply(Request $request, PostComment $post_comment)
{


    $request->validate([
        'comment' => ['required', 'string', 'max:1000'],
    ]);

    $reply = PostComment::create([
        'post_id'   => $post_comment->post_id,
        'parent_id' => $post_comment->id,
        'user_id'   => auth()->id(),
        'comment'   => $request->comment,
    ]);

    $reply->load('user');

    return response()->json([
        'success' => true,
        'reply'   => $reply,
    ]);
}











    /**
     * Store comment / reply.
     */
 public function store(Request $request)
{
    $validated = $request->validate([
        'post_id'   => ['required', 'exists:posts,id'],
        'comment'   => ['required', 'string'],
        'parent_id' => ['nullable', 'exists:post_comments,id'],
    ]);

    $validated['user_id'] = Auth::id();

    $comment = PostComment::create($validated);

    Post::where('id', $validated['post_id'])
        ->increment('comments_count');

    $comment->load('user');

    return response()->json([
        'success' => true,
        'comment' => $comment,
        'comments_count' => Post::find($validated['post_id'])->comments_count,
    ]);
}

    /**
     * Show single comment.
     */
    public function show(PostComment $postComment)
    {
        return response()->json(
            $postComment->load('user', 'replies.user')
        );
    }

    /**
     * Not used.
     */
    public function edit(PostComment $postComment)
    {
        abort(404);
    }

    /**
     * Update comment.
     */
    public function update(Request $request, PostComment $postComment)
    {
        $validated = $request->validate([
            'comment' => ['required', 'string'],
        ]);

        $postComment->update($validated);

        return back()->with(
            'success',
            'Comment updated successfully.'
        );
    }

    /**
     * Delete comment.
     */
    public function destroy(PostComment $postComment)
    {
        Post::where('id', $postComment->post_id)
            ->decrement('comments_count');

        $postComment->delete();

        return back()->with(
            'success',
            'Comment deleted successfully.'
        );
    }
}