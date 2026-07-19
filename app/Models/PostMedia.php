<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PostMedia extends Model
{
   protected $fillable = [
    'post_id',
    'type',
    'file',
    'thumbnail',
    'original_name',
    'size',
    'mime_type',
    'sort_order',
];

    public function post()
    {
        return $this->belongsTo(Post::class);
    }
}