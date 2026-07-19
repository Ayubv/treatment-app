<?php

namespace App\Http\Controllers;

use App\Models\Disease;
use App\Models\TreatmentBook;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;

class TreatmentBookController extends Controller
{
    /**
     * Display all treatment books
     */
public function index()
{
    $treatmentBooks = TreatmentBook::with('disease')
        ->latest()
        ->get();

    return Inertia::render('treatment-books/index', [
        'treatmentBooks' => $treatmentBooks,
    ]);
}


public function create()
{
    return Inertia::render('treatment-books/create', [
        'diseases' => Disease::select('id', 'name')
            ->orderBy('name')
            ->get(),
    ]);
}


public function edit(TreatmentBook $treatmentBook)
{
    return Inertia::render('treatment-books/edit', [
        'treatmentBook' => $treatmentBook->load('disease'),
        'diseases' => Disease::select('id', 'name')->get(),
    ]);
}




    /**
     * Store
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'disease_id'   => 'required|exists:diseases,id',
            'medicine_name'=> 'required|string|max:255',
            'dosage'       => 'nullable|string',
            'duration'     => 'nullable|string',
            'instruction'  => 'nullable|string',
        ]);

        $treatmentBook = TreatmentBook::create($validated);

        return response()->json([
            'status' => 'success',
            'message' => 'Treatment Book created successfully.',
            'data' => $treatmentBook->load('disease'),
        ], 201);
    }

    /**
     * Show
     */
    public function show(TreatmentBook $treatmentBook)
    {
        return response()->json([
            'status' => 'success',
            'data' => $treatmentBook->load('disease'),
        ]);
    }

    /**
     * Update
     */
   public function update(Request $request, TreatmentBook $treatmentBook)
{
    $validated = $request->validate([
        'disease_id'    => ['required', 'exists:diseases,id'],
        'medicine_name' => ['required', 'string', 'max:255'],
        'dosage'        => ['nullable', 'string'],
        'duration'      => ['nullable', 'string'],
        'instruction'   => ['nullable', 'string'],
    ]);

    $treatmentBook->update($validated);

    return redirect()
        ->route('treatment-books.index')
        ->with('success', 'Treatment Book updated successfully.');
}

    /**
     * Delete
     */
    public function destroy(TreatmentBook $treatmentBook)
    {
        $treatmentBook->delete();

        return response()->json([
            'status' => 'success',
            'message' => 'Treatment Book deleted successfully.',
        ]);
    }

    /**
     * Get Treatment Books by Disease Slug
     */
    public function byDisease(string $slug): JsonResponse
    {
        $disease = Disease::where('slug', $slug)
            ->with('treatmentBooks')
            ->first();

        if (! $disease) {
            return response()->json([
                'status' => 'error',
                'message' => 'Disease not found',
                'data' => [],
            ], 404);
        }

        return response()->json([
            'status' => 'success',
            'disease' => [
                'id' => $disease->id,
                'name' => $disease->name,
                'slug' => $disease->slug,
            ],
            'data' => $disease->treatmentBooks,
        ]);
    }
}