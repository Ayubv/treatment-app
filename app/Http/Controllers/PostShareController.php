<?php

namespace App\Http\Controllers;

use App\Models\Post;
use App\Models\PostShare;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class PostShareController extends Controller
{
    /**
     * Display all shares for a post.
     */
    public function index(Post $post)
    {
        return response()->json(
            $post->shares()->with('user')->latest()->get()
        );
    }

    /**
     * Not used.
     */

    public function create()
    {
        abort(404);
    }


    
public function store(Request $request)
{



 try {

        // <<< ALL your existing store() code goes here >>>

    } catch (\Throwable $e) {

        return response()->json([
            'message' => $e->getMessage(),
            'line'    => $e->getLine(),
            'file'    => $e->getFile(),
        ], 500);

    }




    $validated = $request->validate([
        'post_id'         => ['nullable', 'exists:posts,id'],
        'parent_share_id' => ['nullable', 'exists:post_shares,id'],
        'message'         => ['nullable', 'string'],
        'share_type'      => ['required', 'in:timeline,group,page,message'],
    ]);

    if (
        empty($validated['post_id']) &&
        empty($validated['parent_share_id'])
    ) {
        return response()->json([
            'message' => 'Nothing to share.',
        ], 422);
    }

    /*
    |--------------------------------------------------------------------------
    | Create Share
    |--------------------------------------------------------------------------
    */

    $share = PostShare::create([
        'user_id'         => Auth::id(),
        'post_id'         => $validated['post_id'] ?? null,
        'parent_share_id' => $validated['parent_share_id'] ?? null,
        'message'         => $validated['message'] ?? null,
        'share_type'      => $validated['share_type'],
    ]);

    /*
    |--------------------------------------------------------------------------
    | Update Share Count
    |--------------------------------------------------------------------------
    */

    $sharesCount = 0;

    if ($share->post_id) {

        $post = Post::findOrFail($share->post_id);

        $post->increment('shares_count');

        $post->refresh();

        $sharesCount = $post->shares_count;

    } elseif ($share->parent_share_id) {

        $parentShare = PostShare::findOrFail($share->parent_share_id);

        $parentShare->increment('shares_count');

        $parentShare->refresh();

        $sharesCount = $parentShare->shares_count;
    }

    /*
    |--------------------------------------------------------------------------
    | Load Relations
    |--------------------------------------------------------------------------
    */

    $share->load([
        'user',

        // Original post
        'post.user',
        'post.media',
        'post.likes.user',
        'post.comments.user',
        'post.comments.replies.user',
        'post.shares.user',

        // Parent share
        // 'parentShare.user',
        // 'parentShare.likes.user',
        // 'parentShare.comments.user',
        // 'parentShare.comments.replies.user',

        // Original post inside parent share
        // 'parentShare.post.user',
        // 'parentShare.post.media',
        // 'parentShare.post.likes.user',
        // 'parentShare.post.comments.user',
        // 'parentShare.post.comments.replies.user',
    ]);

    

    /*
    |--------------------------------------------------------------------------
    | Response
    |--------------------------------------------------------------------------
    */

    return response()->json([
        'feedItem' => [
            'type'       => 'share',
            'created_at' => $share->created_at,
            'data'       => $share,
        ],

        'shares_count' => $sharesCount,
    ]);
}


/**
     * Display a share.
     */
    public function show(PostShare $postShare)
    {
        return response()->json(
            $postShare->load('user', 'post')
        );
    }

    /**
     * Not used.
     */
    public function edit(PostShare $postShare)
    {
        abort(404);
    }

    /**
     * Update share message.
     */
    public function update(Request $request, PostShare $postShare)
    {
        $validated = $request->validate([
            'message' => ['nullable', 'string'],
        ]);

        $postShare->update([
            'message' => $validated['message'],
        ]);

        return back()->with(
            'success',
            'Share updated successfully.'
        );
    }

    /**
     * Delete a share.
     */
    public function destroy(PostShare $postShare)
    {
        Post::where('id', $postShare->post_id)
            ->decrement('shares_count');

        $postShare->delete();

        return back()->with(
            'success',
            'Share removed successfully.'
        );
    }
}