<?php

namespace App\Http\Controllers;

use App\Http\Resources\DeseasesResource;
use App\Models\Disease;
use Inertia\Inertia;
use Spatie\QueryBuilder\AllowedFilter;

use Spatie\QueryBuilder\QueryBuilder;

class DiseaseController extends Controller
{

    public function index()
    {
        //     return DeseasesResource::collection(
        //     Disease::latest()->get()
        // );

        // return Inertia::render('diseases/index', [
        //         'diseases' => DeseasesResource::collection(
        //             Disease::latest()->get()
        //         ),
        //     ]);




        $diseases = QueryBuilder::for(Disease::class)
            ->allowedFilters(
                'name',
                'slug',
                'description',
                'category',
                'causes',
                'advice',

                AllowedFilter::exact('id'), // AllowedFilter instance
                AllowedFilter::partial('type') // AllowedFilter instance
            )
            ->get();
       return Inertia::render('diseases/index', [
        'diseases' => DeseasesResource::collection($diseases)
    ]);

    }


    public function show(string $slug)
    {
        $disease = Disease::where('slug', $slug)
            ->firstOrFail();

        return Inertia::render('diseases/show', [
            'disease' => $disease,
        ]);
    }
}
