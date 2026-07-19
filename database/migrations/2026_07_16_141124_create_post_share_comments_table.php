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
        Schema::create('post_share_comments', function (Blueprint $table) {

            $table->id();

            // Related Shared Post
            $table->foreignId('post_share_id')
                ->constrained('post_shares')
                ->cascadeOnDelete();

            // Comment Author
            $table->foreignId('user_id')
                ->constrained()
                ->cascadeOnDelete();

            // Parent Comment (Reply Support)
            $table->foreignId('parent_id')
                ->nullable()
                ->constrained('post_share_comments')
                ->nullOnDelete();

            // Comment
            $table->text('comment');

            // Statistics
            $table->unsignedInteger('likes_count')->default(0);

            // Status
            $table->boolean('is_active')->default(true);

            $table->timestamps();

            $table->index('post_share_id');
            $table->index('user_id');
            $table->index('parent_id');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('post_share_comments');
    }
};