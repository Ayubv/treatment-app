<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use App\Models\PostShareComment;
use App\Models\PostShareCommentLike;
use App\Models\PostShareLike;
use App\Models\Treatment;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Hidden;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Fortify\Contracts\PasskeyUser;
use Laravel\Fortify\PasskeyAuthenticatable;
use Laravel\Fortify\TwoFactorAuthenticatable;
use Spatie\Permission\Traits\HasRoles;

#[Fillable(['name', 'email', 'password'])]
#[Hidden(['password', 'two_factor_secret', 'two_factor_recovery_codes', 'remember_token'])]
class User extends Authenticatable implements PasskeyUser
{
    /** @use HasFactory<UserFactory> */
    use HasFactory, Notifiable, PasskeyAuthenticatable, TwoFactorAuthenticatable,HasRoles ;

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
            'two_factor_confirmed_at' => 'datetime',
        ];
    }

    public function treatments()
{
    return $this->hasMany(Treatment::class);
}



public function posts()
{
    return $this->hasMany(Post::class);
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

public function postLikes()
{
    return $this->hasMany(PostLike::class);
}

public function postShares()
{
    return $this->hasMany(PostShare::class);
}
public function sharedPosts()
{
    return $this->hasMany(\App\Models\PostShare::class);
}

public function postShareLikes()
{
    return $this->hasMany(PostShareLike::class);
}


public function postShareComments()
{
    return $this->hasMany(PostShareComment::class);
}

public function postShareCommentLikes()
{
    return $this->hasMany(PostShareCommentLike::class);
}

}
