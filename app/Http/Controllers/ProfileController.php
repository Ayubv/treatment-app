<?php

namespace App\Http\Controllers;

use App\Models\Post;
use App\Models\PostShare;
use App\Models\User;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class ProfileController extends Controller
{
   public function index()
{
    $user = User::withCount([
        'posts',
        'likes',
        'shares',
    ])->findOrFail(Auth::id());

    /*
    |--------------------------------------------------------------------------
    | Original Posts
    |--------------------------------------------------------------------------
    */

    $posts = Post::with([
        'user',
        'media',
        'comments' => function ($query) {
            $query->whereNull('parent_id')
                ->with([
                    'user',
                    'replies.user',
                ])
                ->latest();
        },
        'shares',
    ])
    ->withCount([
        'likes',
        'comments',
        'shares',
    ])
    ->where('user_id', Auth::id())
    ->latest()
    ->get()
    ->map(function ($post) {

        $post->is_liked = $post->likes()
            ->where('user_id', Auth::id())
            ->exists();

        return [
            'type' => 'post',
            'created_at' => $post->created_at,
            'data' => $post,
        ];
    });

 /*
|--------------------------------------------------------------------------
| Shared Posts
|--------------------------------------------------------------------------
*/

$sharedPosts = PostShare::with([
    'user',

    // Direct original post
    'post.user',
    'post.media',

    'post.comments' => function ($query) {
        $query->whereNull('parent_id')
            ->with([
                'user',
                'replies.user',
            ])
            ->latest();
    },

    // Parent share
    'parentShare',
    'parentShare.user',

    // Parent share's original post
    'parentShare.post',
    'parentShare.post.user',
    'parentShare.post.media',

    'parentShare.post.comments' => function ($query) {
        $query->whereNull('parent_id')
            ->with([
                'user',
                'replies.user',
            ])
            ->latest();
    },

    // Share likes
    'likes.user',

    // Share comments
    'comments' => function ($query) {
        $query->whereNull('parent_id')
            ->with([
                'user',
                'likes.user',
                'replies.user',
                'replies.likes.user',
            ])
            ->latest();
    },
])
->withCount([
    'likes',
    'comments',
    'childShares',
])
->where('user_id', Auth::id())
->latest()
->get()
->map(function ($share) {

    /*
    |--------------------------------------------------------------------------
    | Resolve original post
    |--------------------------------------------------------------------------
    */

    $post = $share->post;

    if (!$post && $share->parentShare) {
        $post = $share->parentShare->post;
    }

    if (!$post) {
        return null;
    }

    $post->loadCount([
        'likes',
        'comments',
        'shares',
    ]);

    $post->is_liked = $post->likes()
        ->where('user_id', Auth::id())
        ->exists();

    return [
        'type' => 'share',

        'created_at' => $share->created_at,

        'data' => [

            'id' => $share->id,

            'user' => $share->user,

            'message' => $share->message,

            'share_type' => $share->share_type,

            'parent_share_id' => $share->parent_share_id,

            'likes_count' => $share->likes_count,

            'comments_count' => $share->comments_count,

            'shares_count' => $share->child_shares_count,

            'is_liked' => $share->likes
                ->contains('user_id', Auth::id()),

            'comments' => $share->comments,

            'post' => $post,
        ],
    ];
})
->filter()
->values();


    /*
    |--------------------------------------------------------------------------
    | Merge Feed
    |--------------------------------------------------------------------------
    */

   $feed = collect($posts)
    ->merge(collect($sharedPosts))
    ->sortByDesc('created_at')
    ->values();

    return Inertia::render('profile/index', [

        'user' => $user,
    'feed' => $feed,
    'activity' => [
        'posts' => $user->posts_count,
        'likes' => $user->likes_count,
        'shares' => $user->shares_count,
    ],

    ]);
}



}