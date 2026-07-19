<?php

namespace App\Http\Controllers;

use App\Http\Resources\DeseasesResource;
use App\Models\Disease;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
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


        if ($response = $this->authorizePermission('diseases.view')) {
            return $response;
        }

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


    public function create()
    {
        return Inertia::render('diseases/create');
    }




    public function store(Request $request)
    {
        $data = $request->validate([
            'name'        => 'required|string|max:255|unique:diseases,name',
            'category'    => 'nullable|string|max:255',
            'causes'      => 'nullable|string',

            'advice'      => 'nullable|string',

        ]);

        $data['slug'] = Str::slug($data['name']);

        if (Disease::where('slug', $data['slug'])->exists()) {
            $data['slug'] .= '-' . time();
        }



        Disease::create($data);

        return redirect()
            ->route('diseases.index')
            ->with('success', 'Disease created successfully.');
    }







    public function show(string $slug)
    {

        if ($response = $this->authorizePermission('diseases.show')) {
            return $response;
        }

        $disease = Disease::where('slug', $slug)
            ->firstOrFail();

        return Inertia::render('diseases/show', [
            'disease' => $disease,
        ]);
    }

    public function edit(Disease $disease)
    {
        if ($response = $this->authorizePermission('diseases.edit')) {
            return $response;
        }

        return Inertia::render('diseases/edit', [
            'disease' => $disease,
        ]);
    }



    public function update(Request $request, Disease $disease)
    {
        $data = $request->validate([
            'name'        => 'required|string|max:255|unique:diseases,name,' . $disease->id,
            'category'    => 'nullable|string|max:255',
            'causes'      => 'nullable|string',

            'advice'      => 'nullable|string',
            'image'       => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
        ]);

        if ($data['name'] != $disease->name) {

            $data['slug'] = Str::slug($data['name']);

            if (
                Disease::where('slug', $data['slug'])
                ->where('id', '!=', $disease->id)
                ->exists()
            ) {
                $data['slug'] .= '-' . time();
            }
        }


        $disease->update($data);

        return redirect()
            ->route('diseases.index')
            ->with('success', 'Disease updated successfully.');
    }


    public function destroy(Disease $disease)
    {
        if ($disease->image && Storage::disk('public')->exists($disease->image)) {
            Storage::disk('public')->delete($disease->image);
        }

        $disease->delete();

        return redirect()
            ->route('diseases.index')
            ->with('success', 'Disease deleted successfully.');
    }
}
