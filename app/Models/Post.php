<?php

namespace App\Models;


use App\Models\PostComment;
use App\Models\PostLike;
use App\Models\PostMedia;
use App\Models\PostShare;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Post extends Model
{
    use HasFactory;

   protected $fillable = [
    'user_id',
    'title',
    'content',
    'type',
    'visibility',
    'location',
    'is_live',
    'is_reel',
];

    protected $casts = [
        'is_live' => 'boolean',
        'is_reel' => 'boolean',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function media()
    {
        return $this->hasMany(PostMedia::class);
    }

    public function comments()
    {
        return $this->hasMany(PostComment::class);
    }

    public function likes()
    {
        return $this->hasMany(PostLike::class);
    }

    public function shares()
    {
        return $this->hasMany(PostShare::class);
    }
    
public function posts()
{
    return $this->hasMany(Post::class);
}


  
}
