<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\BookResource;
use App\Models\Book;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Spatie\QueryBuilder\AllowedFilter;
use Spatie\QueryBuilder\QueryBuilder;

class BookController extends Controller
{
    public function index()
    {
        $books = QueryBuilder::for(Book::class)

            ->allowedFilters(
                'title',
                'author',
                'status',
                AllowedFilter::exact('id')
            )

            ->allowedSorts(
                'title',
                'price',
                'published_date',
                'created_at'
            )

            ->where('status', 'published')

            ->paginate(12)

            ->withQueryString();

        return BookResource::collection($books);




// $books = Book::latest()->get();

//     return Inertia::render('books/index', [
//         'books' => BookResource::collection($books),
//     ]);








    }

    public function show(Book $book)
    {
        return new BookResource($book);
    }

    public function store(Request $request)
    {
        $book = Book::create(
            $request->validate([
                'title' => 'required',
                'slug' => 'required|unique:books',
                'author' => 'required',
            ])
        );

        return new BookResource($book);
    }

    public function update(Request $request, Book $book)
    {
        $book->update($request->all());

        return new BookResource($book);
    }

    public function destroy(Book $book)
    {
        $book->delete();

        return response()->json([
            'message' => 'Book deleted successfully'
        ]);
    }
}