<?php

namespace App\Models;

use App\Models\Disease;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;

#[Fillable('disease_id', 'medicine_name', 'dosage', 'duration', 'instruction')]

class TreatmentBook extends Model
{
    //

public function disease()
{
    return $this->belongsTo(Disease::class);
}





}
