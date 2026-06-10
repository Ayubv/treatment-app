<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Http\Requests\StorePostRequest;
use App\Http\Resources\PostResource;
use App\Models\Post;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Spatie\QueryBuilder\QueryBuilder;

class PostController extends Controller
{
    /**
     * Display a listing of the posts.
     */
    public function index()
    {
        // FIXED: Using a clean flat array avoids the Spatie TypeError completely
       
//    $posts = QueryBuilder::for(Post::class)
//         ->allowedFilters('user_id', 'title', 'content') 
//         ->allowedIncludes('user') 
//         ->get();

//     return PostResource::collection($posts);


$posts = QueryBuilder::for(Post::class)
    ->allowedFilters('user_id', 'title', 'content') 
    ->allowedIncludes('user') 
    ->get();

return Inertia::render('posts/index', [
    'posts' => PostResource::collection($posts),
]);





    }

    /**
     * Store a newly created post in storage.
     */
    public function store(StorePostRequest $request): PostResource
    {
        // Safe data extraction based on your nested JSON:API request payload
        $validatedData = $request->validated();
        $attributes = $validatedData['data']['attributes'] ?? $validatedData;
        
        // Assign the authenticated user ID safely
        $attributes['user_id'] = Auth::id() ?: $request->user()?->id;

        $post = Post::create($attributes);

        return new PostResource($post->load('user'));
    }

    /**
     * Display the specified post.
     */
    public function show(Post $post): PostResource
    {
        // FIXED: Changed parameter from 'int $id' to 'Post $post' to leverage Laravel Route Model Binding.
        // Then passed it into Spatie's QueryBuilder to support '?include=user' queries cleanly.
        $singlePost = QueryBuilder::for(Post::class)
           ->allowedIncludes(...['user']) // 
            ->findOrFail($post->id);

        return new PostResource($singlePost);
    }

    /**
     * Update the specified post in storage.
     */
    public function update(StorePostRequest $request, Post $post): PostResource
    {
        $validatedData = $request->validated();
        $attributes = $validatedData['data']['attributes'] ?? $validatedData;
        
        $post->update($attributes);

        return new PostResource($post->load('user'));
    }

    /**
     * Remove the specified post from storage.
     */
    public function destroy(Post $post): Response
    {
        $post->delete();

        return response()->noContent(); 
    }
}