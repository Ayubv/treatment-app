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
        Schema::create('post_share_likes', function (Blueprint $table) {

            $table->id();

            // Shared Post
            $table->foreignId('post_share_id')
                ->constrained('post_shares')
                ->cascadeOnDelete();

            // User who liked the shared post
            $table->foreignId('user_id')
                ->constrained()
                ->cascadeOnDelete();

            $table->timestamps();

            // One user can like a shared post only once
            $table->unique(['post_share_id', 'user_id']);

            $table->index('post_share_id');
            $table->index('user_id');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('post_share_likes');
    }
};