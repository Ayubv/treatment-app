<?php

use App\Http\Controllers\Api\BookController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\ContactController;
use App\Http\Controllers\DiseaseController;
use App\Http\Controllers\NewsController;
use App\Http\Controllers\PermissionController;
use App\Http\Controllers\PostCommentController;
use App\Http\Controllers\PostController;
use App\Http\Controllers\PostLikeController;
use App\Http\Controllers\PostMediaController;
use App\Http\Controllers\PostShareCommentController;
use App\Http\Controllers\PostShareCommentLikeController;
use App\Http\Controllers\PostShareController;
use App\Http\Controllers\PostShareLikeController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\RoleController;
use App\Http\Controllers\SymptomController;
use App\Http\Controllers\TimelineController;
use App\Http\Controllers\TreatmentBookController;
use App\Http\Controllers\TreatmentController;
use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;

Route::inertia('/', 'welcome')->name('home');

/*
|--------------------------------------------------------------------------
| Authenticated Users
|--------------------------------------------------------------------------
*/
Route::middleware(['auth'])->group(function () {

    Route::get('/profile', [ProfileController::class, 'index'])
        ->name('profile.index');

});


Route::get('/timeline', [TimelineController::class, 'index'])
    ->middleware(['auth', 'verified'])
    ->name('timeline.index');


Route::post(
    '/post-comments/{post_comment}/reply',
    [PostCommentController::class, 'reply']
)->name('post-comments.reply');



    Route::resource('posts', PostController::class);

    Route::resource('post-media', PostMediaController::class)
        ->except(['show']);

    Route::resource('post-comments', PostCommentController::class)
        ->except(['create', 'edit']);

    Route::post('/posts/like', [PostLikeController::class, 'store'])
    ->name('posts.like');


Route::post('/posts/like', [PostLikeController::class, 'toggle'])
    ->name('posts.like');


    Route::resource('post-likes', PostLikeController::class)
        ->only(['store', 'destroy']);

    Route::resource('post-shares', PostShareController::class)
        ->only(['store']);






Route::post('/posts/media', [PostMediaController::class, 'store'])->name('post-media.store');
Route::delete('/post-media/{postMedia}', [PostMediaController::class, 'destroy'])->name('post-media.destroy');


Route::get('/post-share-likes/{postShare}', [PostShareLikeController::class, 'index']);

Route::post('/post-share-likes', [PostShareLikeController::class, 'store']);

Route::delete('/post-share-likes/{postShareLike}', [PostShareLikeController::class, 'destroy']);



Route::get(
    '/post-share-comments/{postShare}',
    [PostShareCommentController::class, 'index']
);

Route::post(
    '/post-share-comments',
    [PostShareCommentController::class, 'store']
);

Route::put(
    '/post-share-comments/{postShareComment}',
    [PostShareCommentController::class, 'update']
);

Route::delete(
    '/post-share-comments/{postShareComment}',
    [PostShareCommentController::class, 'destroy']
);






Route::get(
    '/post-share-comment-likes/{postShareComment}',
    [PostShareCommentLikeController::class, 'index']
);

Route::post(
    '/post-share-comment-likes',
    [PostShareCommentLikeController::class, 'store']
);

Route::delete(
    '/post-share-comment-likes/{postShareCommentLike}',
    [PostShareCommentLikeController::class, 'destroy']
);






Route::resource('users', UserController::class);

Route::resource('roles', RoleController::class);

Route::resource('permissions', PermissionController::class);

Route::resource('categories', CategoryController::class);

Route::resource('products', ProductController::class);
Route::resource('treatments', TreatmentController::class);
Route::resource('symptoms', SymptomController::class);
Route::get('/diseases/{slug}/symptoms', [SymptomController::class, 'getByDisease']);
Route::resource('treatment-books', TreatmentBookController::class);

Route::resource('diseases', DiseaseController::class);

Route::get('/contacts', [ContactController::class, 'index'])
    ->name('contacts.index');

Route::middleware(['auth', 'permission:diseases.view'])->group(function () {

    // Route::get('/diseases', [DiseaseController::class, 'index'])
    //     ->name('diseases.index');

    Route::get('/diseases/{slug}', [DiseaseController::class, 'show'])
        ->name('diseases.show');
});

Route::inertia('/dashboard', 'dashboard')
    ->name('dashboard');

/*
    |--------------------------------------------------------------------------
    | Admin Only
    |--------------------------------------------------------------------------
    */


/*
    |--------------------------------------------------------------------------
    | Admin + Doctor
    |--------------------------------------------------------------------------
    */

// Route::middleware('role:admin|doctor')->group(function () {

//     Route::resource('treatments', TreatmentController::class);
// });

/*
    |--------------------------------------------------------------------------
    | Admin + Doctor + PC
    |--------------------------------------------------------------------------
    */

// Route::middleware('role:admin|doctor|pc')->group(function () {

//     Route::resource('posts', PostController::class);

//     Route::resource('news', NewsController::class);

// });



/*
|--------------------------------------------------------------------------
| Public Routes
|--------------------------------------------------------------------------
*/

Route::get('news/newslist', [NewsController::class, 'myNews'])
    ->name('news.index.mine');

Route::get('/symptoms', [SymptomController::class, 'index'])
    ->name('symptoms.index');





Route::get('/diseases/{slug}/symptoms', [SymptomController::class, 'getByDisease']);

Route::get('/books', [BookController::class, 'index'])
    ->name('books.index');


Route::post('/contact', [ContactController::class, 'store'])
    ->name('contact.store');



require __DIR__ . '/settings.php';
