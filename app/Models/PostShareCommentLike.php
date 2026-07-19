<?php

namespace App\Models;

use App\Models\PostShareComment;
use Illuminate\Database\Eloquent\Model;

class PostShareCommentLike extends Model
{
    protected $fillable = [
        'post_share_comment_id',
        'user_id',
    ];

    /*
    |--------------------------------------------------------------------------
    | Shared Comment
    |--------------------------------------------------------------------------
    */
    public function comment()
    {
        return $this->belongsTo(
            PostShareComment::class,
            'post_share_comment_id'
        );
    }

    /*
    |--------------------------------------------------------------------------
    | User
    |--------------------------------------------------------------------------
    */
    public function user()
    {
        return $this->belongsTo(User::class);
    }
}