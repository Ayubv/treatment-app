<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;

#[Fillable(['title',
        'slug',
        'author',
        'isbn',
        'description',
        'price',
        'pages',
        'cover_image',
        'status',
        'published_date',])]

class Book extends Model
{
    //

     protected $casts = [
        'published_date' => 'date',
        'price' => 'decimal:2',
    ];
}
