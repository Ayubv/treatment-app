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
        Schema::create('post_comments', function (Blueprint $table) {

            $table->id();

            // Related Post
            $table->foreignId('post_id')
                ->constrained()
                ->cascadeOnDelete();

            // Comment Author
            $table->foreignId('user_id')
                ->constrained()
                ->cascadeOnDelete();

            // Parent Comment (Reply Support)
            $table->foreignId('parent_id')
                ->nullable()
                ->constrained('post_comments')
                ->nullOnDelete();

            // Comment Text
            $table->text('comment');

            // Statistics
            $table->unsignedInteger('likes_count')->default(0);

            // Status
            $table->boolean('is_active')->default(true);

            $table->timestamps();

            $table->index('post_id');
            $table->index('user_id');
            $table->index('parent_id');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('post_comments');
    }
};