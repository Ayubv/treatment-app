<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('books', function (Blueprint $table) {
            $table->id();

            $table->string('title');
            $table->string('slug')->unique();

            $table->string('author');

            $table->string('isbn')->nullable();

            $table->text('description')->nullable();

            $table->decimal('price', 10, 2)->default(0);

            $table->integer('pages')->nullable();

            $table->string('cover_image')->nullable();

            $table->enum('status', [
                'draft',
                'published'
            ])->default('draft');

            $table->date('published_date')->nullable();

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('books');
    }
};
