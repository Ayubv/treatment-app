<?php

namespace App\Http\Controllers;

use App\Models\Disease;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class TreatmentBookController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        //
    }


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










    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
