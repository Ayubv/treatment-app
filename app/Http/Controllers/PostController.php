<?php

namespace App\Http\Controllers;

use App\Models\Post;
use App\Models\PostShare;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class PostController extends Controller
{
    /**
     * Display a listing of posts.
     */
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

        return Inertia::render('posts/index', [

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


// My post

// public function myPosts()
// {
//     $userId = Auth::id();

//     // Fetch only posts by the logged-in user
//     $posts = Post::where('user_id', $userId)
//         ->with(['user', 'media', 'comments.user', 'comments.replies.user', 'shares'])
//         ->withCount(['likes', 'comments', 'shares'])
//         ->latest()
//         ->paginate(10);

//     // Reuse the same user activity counts for the profile sidebar
//     $user = User::withCount(['posts', 'likes', 'shares'])->find($userId);

//     return Inertia::render('posts/MyPosts', [
//         'posts'    => $posts,
//         'activity' => [
//             'posts'  => $user->posts_count,
//             'likes'  => $user->likes_count,
//             'shares' => $user->shares_count,
//         ],
//     ]);
// }











    /**
     * Show the create form.
     */
    public function create()
    {
        return Inertia::render('posts/create');
    }

    /**
     * Store a new post.
     */
    public function store(Request $request)
    {

        //dd($request->all(), $request->file());



        $userId = Auth::id();

        $validated = $request->validate([
            'title' => ['nullable', 'string', 'max:255'],
            'content' => ['nullable', 'string'],
            'type' => ['required', 'in:text,photo,video,live,reel'],
            'visibility' => ['required'],
            'location' => ['nullable', 'string', 'max:255'],
            'is_live' => ['nullable', 'boolean'],
            'is_reel' => ['nullable', 'boolean'],

            'images.*' => ['nullable', 'image', 'mimes:jpg,jpeg,png,gif,webp', 'max:5120'],
            'video' => [
                'nullable',
                'file',
                'mimes:mp4,mov,avi,webm,mkv',
                'max:102400',
            ],
        ]);

        DB::beginTransaction();

        try {

            $post = Post::create([
                'user_id'    => $userId,
                'title'      => $validated['title'] ?? null,
                'content'    => $validated['content'] ?? null,
                'type'       => $validated['type'],
                'visibility' => $validated['visibility'],
                'location'   => $validated['location'] ?? null,
                'is_live'    => $validated['is_live'] ?? false,
                'is_reel'    => $validated['is_reel'] ?? false,
            ]);

            /*
        |--------------------------------------------------------------------------
        | Upload Images
        |--------------------------------------------------------------------------
        */

            if ($request->hasFile('images')) {

                foreach ($request->file('images') as $image) {

                    $path = $image->storeAs(
                        'posts/images',
                        time() . '_' . $image->getClientOriginalName(),
                        'public'
                    );
                    //dd($path);


                    $media = $post->media()->create([
                        'type'          => 'image',
                        'file'          => $path,
                        'original_name' => $image->getClientOriginalName(),
                        'size'          => $image->getSize(),
                        'mime_type'     => $image->getMimeType(),
                    ]);

                    ($media);
                }
            }

            /*
        |--------------------------------------------------------------------------
        | Upload Video
        |--------------------------------------------------------------------------
        */


            if ($request->hasFile('video')) {

                $video = $request->file('video');

                //$path = $video->store('posts/videos', 'public');
                //dd($path);

                $filename = time() . '_' . $video->getClientOriginalName();

                $path = $video->storeAs(
                    'posts/videos',
                    $filename,
                    'public'
                );

                $post->media()->create([
                    'type'          => 'video',
                    'file'          => $path,
                    'original_name' => $video->getClientOriginalName(),
                    'size'          => $video->getSize(),
                    'mime_type'     => $video->getMimeType(),
                    'thumbnail'     => null,
                ]);
            }




            DB::commit();

            $post->load([
                'user',
                'media',
            ]);

            $post->loadCount([
                'likes',
                'comments',
                'shares',
            ]);

            $post->is_liked = false;

            DB::commit();

            return response()->json([
                'success' => true,
                'post' => [
                    'type' => 'post',
                    'created_at' => $post->created_at,
                    'data' => $post,
                ],
            ]);
        } catch (\Exception $e) {

            DB::rollBack();

            return back()->withErrors([
                'error' => $e->getMessage(),
            ]);
        }
    }





    /**
     * Display a single post.
     */
    public function show(Post $post)
    {
        $post->load([
            'user',
            'media',
            'likes',
            'comments.user',
            'shares',
        ]);

        return Inertia::render('posts/show', [
            'post' => $post,
        ]);
    }

    /**
     * Show edit form.
     */
    public function edit(Post $post)
    {
        return Inertia::render('posts/edit', [
            'post' => $post,
        ]);
    }

    /**
     * Update post.
     */
    public function update(Request $request, Post $post)
    {
        $validated = $request->validate([
            'title' => ['nullable', 'string', 'max:255'],
            'content' => ['nullable', 'string'],
            'type' => ['required'],
            'visibility' => ['required'],
            'location' => ['nullable', 'string', 'max:255'],
            'is_live' => ['boolean'],
            'is_reel' => ['boolean'],
        ]);

        $post->update($validated);

        return redirect()
            ->route('posts.index')
            ->with('success', 'Post updated successfully.');
    }

    /**
     * Delete post.
     */
    public function destroy(Post $post)
    {
        $post->delete();

        return redirect()
            ->route('posts.index')
            ->with('success', 'Post deleted successfully.');
    }
}
