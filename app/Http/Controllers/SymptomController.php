<?php

namespace App\Http\Controllers;

use App\Models\Disease;
use App\Models\Symptom;
use Illuminate\Http\Request;

class SymptomController extends Controller
{
    

  public function index(Request $request)
    {
        $symptoms = Symptom::with('disease')
            ->join('diseases', 'symptoms.disease_id', '=', 'diseases.id')
            ->orderBy('diseases.name', 'asc')   // disease wise order
            ->orderBy('symptoms.symptom', 'asc') // symptom wise order
            ->select('symptoms.*')
            ->get();

        return response()->json([
            'status' => 'success',
            'data' => $symptoms->map(function ($item) {
                return [
                    'id' => $item->id,
                    'symptom' => $item->symptom,
                    'disease' => [
                        'id' => $item->disease->id,
                        'name' => $item->disease->name,
                        'slug' => $item->disease->slug,
                    ],
                    'created_at' => $item->created_at,
                ];
            }),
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








}

