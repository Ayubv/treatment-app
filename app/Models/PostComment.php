<?php

namespace App\Models;

use App\Models\Post;

use App\Models\User;
use Illuminate\Database\Eloquent\Model;

class PostComment extends Model
{
    protected $fillable = [
        'post_id',
        'user_id',
        'parent_id',
        'comment',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function post()
    {
        return $this->belongsTo(Post::class);
    }

    public function parent()
    {
        return $this->belongsTo(PostComment::class, 'parent_id');
    }


    public function replies()
    {
        return $this->hasMany(PostComment::class, 'parent_id')
            ->with(['user', 'replies.user']);
    }







}
