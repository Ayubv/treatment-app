<?php

namespace App\Http\Controllers;

use App\Models\PostShare;
use App\Models\PostShareLike;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class PostShareLikeController extends Controller
{
    /**
     * Display likes for a shared post.
     */
    public function index(PostShare $postShare)
    {
        return response()->json(
            $postShare->likes()->with('user')->latest()->get()
        );
    }

    /**
     * Like / Unlike a shared post.
     */
   public function store(Request $request)
{
    $validated = $request->validate([
        'post_share_id' => ['required', 'exists:post_shares,id'],
    ]);

    try {

        $share = PostShare::findOrFail($validated['post_share_id']);

        //dump('1 Share Found');

        $like = PostShareLike::where([
            'post_share_id' => $share->id,
            'user_id' => Auth::id(),
        ])->first();

        //dump('2 Like Checked');

        if ($like) {

            $like->delete();

           // dump('3 Like Deleted');

            return response()->json([
                'liked' => false,
                'likes_count' => $share->likes()->count(),
            ]);
        }

        //dump('4 Creating Like');

        $newLike = PostShareLike::create([
            'post_share_id' => $share->id,
            'user_id' => Auth::id(),
        ]);

        //dump('5 Created', $newLike);

        return response()->json([
            'liked' => true,
            'likes_count' => $share->likes()->count(),
        ]);

    } catch (\Throwable $e) {

        dd(
            $e->getMessage(),
            $e->getFile(),
            $e->getLine()
        );
    }
}

    /**
     * Remove a like.
     */
    public function destroy(PostShareLike $postShareLike)
    {
        $share = $postShareLike->share;

        $postShareLike->delete();

        return response()->json([
            'liked'       => false,
            'likes_count' => $share->likes()->count(),
        ]);
    }
}