<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreNewsRequest;
use App\Http\Resources\V1\NewsResource; // Adjust path if your resource is in a different folder
use App\Models\News;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Spatie\QueryBuilder\QueryBuilder;
// -----------------------------

class NewsController extends Controller
{
    public function index()
    {

$news = QueryBuilder::for(News::class)
        ->where('status', 'published')
        ->paginate(20);

    return Inertia::render('news/index', [
        'news' => NewsResource::collection($news),
    ]);

       


// $news = QueryBuilder::for(News::class)
//     ->allowedFilters(
//         'title', 
//         'status', 
//         \Spatie\QueryBuilder\AllowedFilter::exact('id')
//     )
//     ->allowedSorts('id', 'title', 'published_at', 'created_at')
//     ->allowedIncludes('author')
//     ->where('status', 'published')
//     ->paginate(request()->query('page', 20))
//     ->withQueryString();


//         return NewsResource::collection($news);
    }

    public function create()
    {
        return Inertia::render('news/create');
    }

   public function store(StoreNewsRequest $request): JsonResponse
    {
        // 1. Extract validated fields from under data.attributes
        $attributes = $request->validated('data.attributes');

        // 2. Map JSON:API relationship pointer to your database foreign key (author_id)
        if ($request->has('data.relationships.author.data.id')) {
            $attributes['author_id'] = $request->validated('data.relationships.author.data.id');
        }

        // 3. Create the News record
        $news = News::create($attributes);

        // 4. Return 201 Created response formatted back into JSON:API specification
        return (new NewsResource($news))
            ->response()
            ->setStatusCode(201);
    }

    public function show(News $news)
    {

        return Inertia::render('news/index', [
        'news' => new NewsResource($news),
            ]);


    }

    public function edit(News $news)
    {
        return Inertia::render('news/edit', [
            'news' => $news->load('user'),
        ]);
    }

    public function update(Request $request, News $news): JsonResponse
    {
        $validated = $request->validate([
            'title' => 'sometimes|string|max:255',
            'content' => 'sometimes|string',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
            'published_at' => 'nullable|date',
        ]);

        if ($request->hasFile('image')) {
            $validated['image'] = $request->file('image')->store('news', 'public');
        }

        $news->update($validated);

        return response()->json($news->fresh('user'));
    }

    public function destroy(News $news): JsonResponse
    {
        $news->delete();

        return response()->json(null, 204);
    }

 public function myNews()
{
    $user = Auth::user();

    // নিউজ ডাটা নিয়ে আসা
    $newsPaginated = News::where('status', '=','published') // আপনার ডাটাবেজ অনুযায়ী author_id বা user_id দিন
        ->latest()
        ->paginate(20)
        ->withQueryString();

    // রিয়্যাক্ট পেজে ডাটা পাঠানো (resolve() ব্যবহার করে JSON জটলা মুক্ত করা হলো)
    return Inertia::render('news/newslist', [
        'news' => NewsResource::collection($newsPaginated)->resolve(),
        'meta' => [
            'current_page' => $newsPaginated->currentPage(),
            'last_page' => $newsPaginated->lastPage(),
            'total' => $newsPaginated->total(),
        ]
    ]);
}

}
