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
        Schema::create('post_media', function (Blueprint $table) {

            $table->id();

            // Post
            $table->foreignId('post_id')
                ->constrained()
                ->cascadeOnDelete();

            // Media Type
            $table->enum('type', [
                'image',
                'video',
                'document',
                'audio',
            ]);

            // File Path
            $table->string('file');

            // Thumbnail (for video)
            $table->string('thumbnail')->nullable();

            // Original filename
            $table->string('original_name')->nullable();

            // File size (bytes)
            $table->unsignedBigInteger('size')->nullable();

            // MIME type
            $table->string('mime_type')->nullable();

            // Display order
            $table->unsignedInteger('sort_order')->default(0);

            $table->timestamps();

            $table->index('post_id');
            $table->index('type');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('post_media');
    }
};