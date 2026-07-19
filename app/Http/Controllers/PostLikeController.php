<?php

namespace App\Http\Controllers;

use App\Models\Post;
use App\Models\PostLike;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class PostLikeController extends Controller
{
    /**
     * Display all likes for a post.
     */
   public function index(Post $post)
   
   { 
    
   return response()->json( $post->likes()->with('user')->latest()->get()
   
   );
   
   }

    /**
     * Not used.
     */
    public function create()
    {
        abort(404);
    }

    /**
     * Toggle Like / Unlike.
     */

 public function toggle(Request $request)
    {
        $request->validate([
            'post_id' => ['required', 'exists:posts,id'],
        ]);

        $post = Post::findOrFail($request->post_id);

        $userId = Auth::id();

        $like = PostLike::where('post_id', $post->id)
            ->where('user_id', $userId)
            ->first();

        if ($like) {

            $like->delete();

            $post->decrement('likes_count');

            return response()->json([
                'liked' => false,
                'likes_count' => $post->fresh()->likes_count,
            ]);
        }

        PostLike::create([
            'post_id' => $post->id,
            'user_id' => $userId,
        ]);

        $post->increment('likes_count');

        return response()->json([
            'liked' => true,
            'likes_count' => $post->fresh()->likes_count,
        ]);
    }








  public function store(Request $request)
   { $request->validate([ 
    
   'post_id' => ['required', 'exists:posts,id'], 
   
   ]); 

   $post = Post::findOrFail($request->post_id); $userId = Auth::id(); 

   $like = PostLike::where('post_id',
   
   $post->id) ->where('user_id', $userId) ->first();


    if ($like) { $like->delete(); $post->decrement('likes_count');
    
    return response()->json([ 'success' => true, 'liked' => false, 
    
    'likes_count' => $post->fresh()->likes_count, ]); 
    
    } PostLike::create([ 'post_id' => $post->id,
    
    'user_id' => $userId, ]);
    
    $post->increment('likes_count');
    
    return response()->json([
        
    'success' => true, 'liked' => true, 'likes_count' => $post->fresh()->likes_count,
    
    ]);
   
   
   }


    /**
     * Show one like.
     */
    public function show(PostLike $postLike)
    {
        return response()->json(
            $postLike->load('user')
        );
    }

    /**
     * Not used.
     */
    public function edit(PostLike $postLike)
    {
        abort(404);
    }

    /**
     * Not used.
     */
    public function update(Request $request, PostLike $postLike)
    {
        abort(404);
    }

    /**
     * Remove a like.
     */
    public function destroy(PostLike $postLike)
    {
        Post::where('id', $postLike->post_id)
            ->decrement('likes_count');

        $postLike->delete();

        return back()->with(
            'success',
            'Like removed.'
        );
    }
}