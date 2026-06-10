<?php

use App\Http\Controllers\Api\BookController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\DiseaseController;
use App\Http\Controllers\NewsController;
use App\Http\Controllers\PostController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\SymptomController;
use App\Http\Controllers\TreatmentController;
use Illuminate\Support\Facades\Route;

Route::inertia('/', 'welcome')->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
});

// ১. রিসোর্স রাউটগুলোর উপরে এই রাউটটি নিয়ে আসুন
Route::get('news/newslist', [NewsController::class, 'myNews'])->name('news.index.mine');



Route::resource('categories', CategoryController::class);
Route::resource('products', ProductController::class);
Route::resource('posts', PostController::class);
Route::resource('news', NewsController::class);
Route::middleware('auth')->group(function () {
    Route::resource('treatments', TreatmentController::class);
});
Route::get('/symptoms', [SymptomController::class, 'index'])
    ->name('symptoms.index');


Route::get('/diseases/{slug}/symptoms', [SymptomController::class, 'getByDisease']);

Route::get('/diseases', [DiseaseController::class, 'index']);

Route::get('/diseases/{slug}', [DiseaseController::class, 'show'])
    ->name('diseases.show');


Route::get('/books', [BookController::class, 'index'])
    ->name('books.index');



require __DIR__.'/settings.php';
