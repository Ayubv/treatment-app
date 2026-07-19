<?php

namespace App\Models;

use App\Models\PostShare;
use App\Models\PostShareCommentLike;
use App\Models\User;
use Illuminate\Database\Eloquent\Model;

class PostShareComment extends Model
{
    protected $fillable = [
        'post_share_id',
        'user_id',
        'parent_id',
        'comment',
        'likes_count',
        'is_active',
    ];

    public function postShare()
{
    return $this->belongsTo(PostShare::class);
}

public function replies()
{
    return $this->hasMany(PostShareComment::class, 'parent_id');
}

public function parent()
{
    return $this->belongsTo(PostShareComment::class, 'parent_id');
}

public function likes()
{
    return $this->hasMany(PostShareCommentLike::class);
}

public function user()
{
    return $this->belongsTo(User::class);
}











}