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
        Schema::create('posts', function (Blueprint $table) {

            $table->id();

            // User
            $table->foreignId('user_id')
                ->constrained()
                ->cascadeOnDelete();

            // Title (Optional)
            $table->string('title')->nullable();

            // Post Content
            $table->longText('content')->nullable();

            // Post Type
            $table->enum('type', [
                'text',
                'photo',
                'video',
                'live',
                'reel',
                'document',
            ])->default('text');

            // Privacy
            $table->enum('visibility', [
                'public',
                'friends',
                'private',
            ])->default('public');

            // Location
            $table->string('location')->nullable();

            // Status
            $table->boolean('is_active')->default(true);

            // Pin Post
            $table->boolean('is_pinned')->default(false);

            // Live
            $table->boolean('is_live')->default(false);

            // Reel
            $table->boolean('is_reel')->default(false);

            // Statistics
            $table->unsignedBigInteger('views')->default(0);
            $table->unsignedBigInteger('likes_count')->default(0);
            $table->unsignedBigInteger('comments_count')->default(0);
            $table->unsignedBigInteger('shares_count')->default(0);

            $table->timestamps();

            // Indexes
            $table->index('user_id');
            $table->index('type');
            $table->index('visibility');
            $table->index('created_at');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('posts');
    }
};