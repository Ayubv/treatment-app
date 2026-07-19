<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreTreatmentRequest;
use App\Models\Disease;
use App\Models\Treatment;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class TreatmentController extends Controller
{
    public function index()
    {

        if ($response = $this->authorizePermission('treatments.view')) {
            return $response;
        }

        $userId = Auth::id();
        $treatments = Treatment::where('user_id', $userId)->latest()->paginate(10);
        return Inertia::render('treatments/index', [
            'treatments' => $treatments,
        ]);
    }

    public function create()
    {
        return Inertia::render('treatments/create', [
            'diseases' => Disease::select(
                'id',

                'name',
                'slug',
                'category',
                'causes',
                'advice'
            )->get(),
        ]);
    }

    public function store(StoreTreatmentRequest $request)
    {
        Treatment::create([
            ...$request->validated(),
            'user_id' => Auth::id(),
        ]);

        return redirect()->route('treatments.index')
            ->with('success', 'Treatment created successfully.');
    }

    public function show(Treatment $treatment)
    {
        return Inertia::render('treatments/show', [
            'treatment' => $treatment,
        ]);
    }

    public function edit(Treatment $treatment)
    {
        return Inertia::render('treatments/edit', [
            'treatment' => $treatment,
        ]);
    }

    public function update(StoreTreatmentRequest $request, Treatment $treatment)
    {
        $treatment->update($request->validated());

        return redirect()->route('treatments.index')
            ->with('success', 'Treatment updated successfully.');
    }

    public function destroy(Treatment $treatment)
    {
        $treatment->delete();

        return redirect()->route('treatments.index')
            ->with('success', 'Treatment deleted successfully.');
    }
}
