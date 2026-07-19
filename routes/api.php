<?php

use App\Http\Controllers\Api\BookController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\NewsController;
use App\Http\Controllers\PostController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\SymptomController;
use App\Http\Controllers\TreatmentBookController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
*/

// সমস্ত API রাউটের নামের আগে 'api.' প্রিফিক্স যুক্ত করা হলো (যাতে web.php-এর সাথে নাম না মিলে)
Route::name('api.')->group(function () {

    // ==================== VERSION 1 (V1) ROUTES ====================
    Route::prefix('v1')->name('v1.')->group(function () {
        
        // Public V1 Routes
        //Route::apiResource('posts', PostController::class)->except(['store']);
        
        // Explicit News JSON:API Endpoints
        Route::get('/news', [NewsController::class, 'index'])->name('news.index');
        Route::post('/news', [NewsController::class, 'store'])->name('news.store');
        Route::get('/news/{news}', [NewsController::class, 'show'])->name('news.show');

        // Authenticated V1 Routes
        // Route::middleware('auth:sanctum')->group(function () {
        //     Route::post('/posts', [PostController::class, 'store'])->name('posts.store');
        // });
        
    });

    // ==================== VERSION 2 (V2) ROUTES ====================
    Route::prefix('v2')->name('v2.')->group(function () {
       // Route::apiResource('posts', PostController::class); 
    });

    // ==================== GLOBAL RESOURCE ROUTES ====================
    // ক্যাটাগরি এবং প্রোডাক্ট রাউট গ্রুপ
    Route::apiResource('categories', CategoryController::class);
    Route::apiResource('products', ProductController::class);

    // ==================== OTHER MEDICAL/SPECIFIC ROUTES ====================
    Route::get('/diseases/{slug}/symptoms', [SymptomController::class, 'getByDisease'])->name('diseases.symptoms');
    Route::get('/diseases/{slug}/treatment-books', [TreatmentBookController::class, 'byDisease'])->name('diseases.treatment-books');

});


Route::prefix('v1')
    ->name('api.')
    ->group(function () {

        Route::apiResource(
            'books',
            BookController::class
        );
    });


    Route::prefix('v1')
    ->name('api.')
    ->group(function () {

        Route::apiResource(
            'news',
            NewsController::class
        );
    });