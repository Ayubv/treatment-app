<?php

namespace App\Models;

use App\Models\User;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;

#[Fillable([
    'name',
    'user_id',
    'age',
    'disease_name',
    'treatment_dosage',
    'temperature',
    'gender',
    'disease_description',
    'cattle_breed',
    'symptom',
    'weight',
])]



class Treatment extends Model
{
    
    public function user()
{
    return $this->belongsTo(User::class);
}

   
}
