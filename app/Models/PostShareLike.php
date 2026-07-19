<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PostShareLike extends Model
{
    protected $fillable = [
        'post_share_id',
        'user_id',
    ];

    /*
    |--------------------------------------------------------------------------
    | Shared Post
    |--------------------------------------------------------------------------
    */

    public function share()
    {
        return $this->belongsTo(PostShare::class, 'post_share_id');
    }

    /*
    |--------------------------------------------------------------------------
    | User who liked the shared post
    |--------------------------------------------------------------------------
    */

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}