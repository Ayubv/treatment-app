<?php

namespace App\Models;

use App\Models\Category;
use App\Models\Symptom;
use App\Models\Treatment;
use App\Models\TreatmentBook;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
#[Fillable([
    'name',
    'slug',
    'description',
    'category',
      'causes',
    'advice',
])]

class Disease extends Model
{
    /** @use HasFactory<\Database\Factories\DiseaseFactory> */
    use HasFactory;

 public function symptoms()
    {
        return $this->hasMany(Symptom::class);
    }

public function treatmentBooks()
{
    return $this->hasMany(TreatmentBook::class);
}

public function category()
{
    return $this->belongsTo(Category::class);
}


public function treatments()
    {
        return $this->hasMany(Treatment::class);
    }


}
