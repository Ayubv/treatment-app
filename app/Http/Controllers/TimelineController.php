<?php

namespace App\Http\Controllers;

use App\Models\Post;
use App\Models\PostShare;
use App\Models\User;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class TimelineController extends Controller
{
    public function index()
    {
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
        ->latest()
        ->get()
        ->map(function ($post) {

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

    'post.user',
    'post.media',

    // Likes on shared post
    'likes.user',

    // Comments on shared post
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
])
->latest()
->get()
->map(function ($share) {

    return [
        'type' => 'share',

        'created_at' => $share->created_at,

        'data' => [

            'id' => $share->id,

            'user' => $share->user,

            'message' => $share->message,

            'share_type' => $share->share_type,

            // Facebook share statistics
            'likes_count' => $share->likes_count,

            'comments_count' => $share->comments_count,

            'is_liked' => $share->likes
                ->contains('user_id', Auth::id()),

            // Share comments
            'comments' => $share->comments,

            // Original post
            'post' => $share->post,
        ],
    ];

});



        /*
        |--------------------------------------------------------------------------
        | Merge Timeline
        |--------------------------------------------------------------------------
        */

        $feed = $posts
            ->merge($sharedPosts)
            ->sortByDesc('created_at')
            ->values();

        /*
        |--------------------------------------------------------------------------
        | Logged User Activity
        |--------------------------------------------------------------------------
        */
//dd($feed->take(3));
        $user = User::withCount([
            'posts',
            'likes',
            'sharedPosts',
        ])->findOrFail(Auth::id());

        return Inertia::render('timeline/index', [

            'feed' => $feed,

            'activity' => [

                'posts' =>
                    $user->posts_count +
                    $user->shared_posts_count,

                'likes' => $user->likes_count,

                'shares' => $user->shared_posts_count,

            ],

        ]);
    }



    
}