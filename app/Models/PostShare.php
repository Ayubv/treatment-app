<?php

namespace App\Models;

use App\Models\Post;
use App\Models\PostShareComment;
use App\Models\PostShareLike;
use App\Models\User;
use Illuminate\Database\Eloquent\Model;

class PostShare extends Model
{
    protected $fillable = [
        'user_id',
        'post_id',
        'parent_share_id',
        'message',
        'share_type',
    ];

    public function post()
    {
        return $this->belongsTo(Post::class);
    }

    public function parentShare()
    {
        return $this->belongsTo(PostShare::class, 'parent_share_id');
    }

    public function childShares()
    {
        return $this->hasMany(PostShare::class, 'parent_share_id');
    }

    public function comments()
    {
        return $this->hasMany(PostShareComment::class);
    }

    public function likes()
    {
        return $this->hasMany(PostShareLike::class);
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }








    
}