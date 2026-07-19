<?php

namespace App\Http\Controllers;

use App\Models\Disease;
use App\Models\Symptom;
use Illuminate\Http\Request;
use Inertia\Inertia;

class SymptomController extends Controller
{
    

  public function index()
{
    if ($response = $this->authorizePermission('symptoms.view')) {
            return $response;
        }

  return Inertia::render('symptoms/index', [
    'symptoms' => Symptom::with('disease')->get(),
    'diseases' => Disease::orderBy('category')->orderBy('name')->get(),
]);
}


 public function getByDisease($slug)
    {
        $disease = Disease::where('slug', $slug)
            ->with(['symptoms'])
            ->first();

        if (!$disease) {
            return response()->json([
                'data' => []
            ]);
        }

        return response()->json([
            'data' => $disease->symptoms->map(function ($s) {
                return [
                    'id' => $s->id,
                    'symptom' => $s->symptom,
                    
                ];
            })
        ]);
    }



public function create()
{
    //$this->authorize('create', Symptom::class);

    return Inertia::render('symptoms/create', [
        'diseases' => Disease::select('id', 'name')
            ->orderBy('name')
            ->get(),
    ]);
}





public function store(Request $request)
{
    //$this->authorize('create', Symptom::class);

    $validated = $request->validate([
        'disease_id' => ['required', 'exists:diseases,id'],
        'symptom'    => ['required', 'string', 'max:255'],
    ]);

    Symptom::create($validated);

    return redirect()
        ->route('symptoms.index')
        ->with('success', 'Symptom created successfully.');
}



public function edit(Symptom $symptom)
{
   // $this->authorize('update', $symptom);

    return Inertia::render('symptoms/edit', [
        'symptom' => $symptom,
        'diseases' => Disease::select('id', 'name')
            ->orderBy('name')
            ->get(),
    ]);
}

public function update(Request $request, Symptom $symptom)
{
    //$this->authorize('update', $symptom);

    $validated = $request->validate([
        'disease_id' => ['required', 'exists:diseases,id'],
        'symptom' => ['required', 'string'],
    ]);

    $symptom->update($validated);

    return redirect()
        ->route('symptoms.index')
        ->with('success', 'Symptom updated successfully.');
}


public function destroy(Symptom $symptom)
{
    $this->authorize('delete', $symptom);

    $symptom->delete();

    return redirect()
        ->route('symptoms.index')
        ->with('success', 'Symptom deleted successfully.');
}




}

